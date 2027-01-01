"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { MAX_IMAGES, imageTypes, type ImageView } from "@/lib/cms";
import { errorText } from "./actions";

function upload(
  id: string,
  file: File,
  extension: string,
  progress: (amount: number) => void,
): Promise<ImageView> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", "/api/admin/projects/" + id + "/images");
    request.responseType = "json";
    request.timeout = 40000;
    request.setRequestHeader("x-file-extension", extension);
    request.setRequestHeader("Content-Type", file.type);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable)
        progress(Math.round((event.loaded * 100) / event.total));
    };
    request.onload = () => {
      const response = request.response;
      if (request.status === 201 && response?.success === true) resolve(response.data);
      else
        reject(
          Error(
            request.status === 503
              ? "Image storage or scanning is unavailable. No image was attached."
              : response?.error?.code === "STAGING_FULL"
                ? "Save your current selection or wait for unused uploads to expire."
                : "Upload rejected. Check your session, file type and dimensions.",
          ),
        );
    };
    request.onerror = request.ontimeout = () =>
      reject(Error("Upload interrupted. Please try again."));
    request.send(file);
  });
}
export function Images({
  id,
  limit,
  images,
  update,
  busy,
}: {
  id: string;
  limit: number;
  images: ImageView[];
  update: (images: ImageView[]) => void;
  busy: (value: boolean) => void;
}) {
  const [status, setStatus] = useState(""),
    [error, setError] = useState("");
  async function add(files: File[], replace?: number) {
    if (!files.length) return;
    setError("");
    if (replace === undefined && files.length + images.length > MAX_IMAGES) {
      setError("Choose up to five images total.");
      return;
    }
    busy(true);
    const next = [...images];
    try {
      for (const [index, file] of files.entries()) {
        const extension = file.name.split(".").at(-1)?.toLowerCase() ?? "";
        if (
          !file.name.includes(".") ||
          !file.size ||
          file.size > limit ||
          !Object.entries(imageTypes).some(
            ([type, extensions]) =>
              file.type === type && extensions.includes(extension),
          )
        )
          throw Error("Choose a supported file within the size limit.");
        const image = await upload(id, file, extension, (percent) =>
          setStatus(
            "Image " +
              (index + 1) +
              " of " +
              files.length +
              (percent === 100 ? " · Checking file…" : " · " + percent + "%"),
          ),
        );
        if (replace === undefined) next.push(image);
        else next[replace] = image;
        update([...next]);
      }
    } catch (issue) {
      setError(errorText(issue));
    } finally {
      setStatus("");
      busy(false);
    }
  }
  function move(from: number, to: number) {
    const reordered = [...images];
    const [image] = reordered.splice(from, 1);
    if (image) reordered.splice(to, 0, image);
    update(reordered);
  }
  function chooser(index?: number) {
    if (!limit) return null;
    return (
      <label className="filepick">
        {index === undefined ? "Add images" : "Replace"}
        <input
          type="file"
          multiple={index === undefined}
          accept={Object.keys(imageTypes).join(",")}
          onChange={(event) => {
            void add(Array.from(event.target.files ?? []), index);
            event.target.value = "";
          }}
        />
      </label>
    );
  }
  return (
    <section className="panel stack">
      <div className="row">
        <h2>Project images · {images.length} of 5</h2>
        {images.length < MAX_IMAGES && chooser()}
      </div>
      {limit ? (
        <p>
          JPEG, PNG, WebP or AVIF. Up to {Math.round(limit / 1024)} KB and 8 megapixels
          per image. Save within one hour to keep new uploads.
        </p>
      ) : (
        <p>
          Uploads are unavailable until image storage and scanning are configured. You
          can still save your project.
        </p>
      )}
      {images.map((image, index) => (
        <div className="image-row" key={image.id}>
          <Image unoptimized src={image.url} alt={image.alt} width={160} height={100} />
          <div className="stack">
            <label>
              {index === 0 ? "Cover image" : "Image " + (index + 1)} description
              <input
                maxLength={180}
                required
                value={image.alt}
                onChange={(event) =>
                  update(
                    images.map((item) =>
                      item === image ? { ...item, alt: event.target.value } : item,
                    ),
                  )
                }
              />
            </label>
            <div className="bar">
              {index > 0 && (
                <button type="button" onClick={() => move(index, 0)}>
                  Use as cover
                </button>
              )}
              <button
                type="button"
                disabled={!index}
                aria-label="Move image up"
                onClick={() => move(index, index - 1)}
              >
                <ArrowUp />
              </button>
              <button
                type="button"
                disabled={index === images.length - 1}
                aria-label="Move image down"
                onClick={() => move(index, index + 1)}
              >
                <ArrowDown />
              </button>
              {chooser(index)}
              <button
                type="button"
                aria-label="Remove image"
                onClick={() => {
                  if (confirm("Remove this image when the project is saved?"))
                    update(images.filter((item) => item.id !== image.id));
                }}
              >
                <Trash2 />
              </button>
            </div>
          </div>
        </div>
      ))}
      {status && <p role="status">{status}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
