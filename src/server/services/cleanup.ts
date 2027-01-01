import "server-only";
import { tables, logEvent } from "../db/index.ts";
import { destroyImage } from "../integrations/cloud.ts";

export async function cleanAssets(remove = destroyImage) {
  const records = await tables();
  for (let count = 0; count < 4; count++) {
    const now = new Date();
    const asset = await records.assets.findOneAndUpdate(
      {
        state: { $in: ["uploading", "staged", "remove", "deleting"] },
        nextAttempt: { $lte: now },
        attempts: { $lt: 6 },
      },
      {
        $set: {
          state: "deleting",
          updatedAt: now,
          nextAttempt: new Date(Date.now() + 300000),
        },
        $inc: { attempts: 1 },
      },
      { sort: { nextAttempt: 1 }, returnDocument: "after" },
    );
    if (!asset) break;
    try {
      if (await records.projects.findOne({ "images.id": asset._id }))
        throw Error("Media still in use");
      await remove(asset);
      await records.assets.deleteOne({
        _id: asset._id,
        state: "deleting",
        projectId: asset.projectId,
        attempts: asset.attempts,
      });
      await logEvent(null, "image.cleaned", asset.projectId);
    } catch {
      console.error(JSON.stringify({ event: "media.cleanup_deferred" }));
    }
  }
}
