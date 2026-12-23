import { useRef, useState } from "react";
import { X } from "lucide-react";
import { images } from "../config/images";
import credits from "../config/photoCredits.json";

export function Credit({ id }) {
  const source = credits[images[id].src];
  if (!source) return null;
  return (
    <span className="photo-credit" title={source.caption}>
      {source.ai ? source.credit : "Ảnh: " + source.credit}
    </span>
  );
}

export function CreditDirectory() {
  const dialog = useRef(null);
  return (
    <>
      <button
        className="credit-link"
        onClick={() => dialog.current.showModal()}
      >
        Xem nguồn từng hình ảnh
      </button>
      <dialog
        ref={dialog}
        className="credit-directory"
        data-lenis-prevent
        aria-labelledby="credit-heading"
      >
        <div className="credit-heading">
          <h3 id="credit-heading">Nguồn hình ảnh</h3>
          <button
            className="circle"
            aria-label="Đóng nguồn hình ảnh"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <p>
          Các năm trên dòng thời gian chỉ mốc sự kiện, có thể khác năm chụp ảnh.
        </p>
        <ul>
          {Object.entries(images).map(([id, { src, alt }]) => {
            const source = credits[src];
            if (!source || !__LOCAL_IMAGES__.includes(src)) return null;
            return (
              <li key={src}>
                <strong>
                  {src.startsWith("/images/history/") ? "Mốc " + id : alt}
                </strong>
                <p>{source.caption}</p>
                {source.ai ? (
                  source.credit
                ) : (
                  <a
                    href={source.url}
                    title={source.title}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.credit} ↗
                  </a>
                )}
                {source.license && (
                  <a
                    href={source.license}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Giấy phép CC BY 2.0 ↗
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </dialog>
    </>
  );
}
export function ImageWithFallback({
  src,
  alt,
  position = "center",
  aspectRatio,
  eager = false,
  className = "",
  children,
}) {
  const [failed, setFailed] = useState("");
  const source = credits[src] || credits[src.replace("./", "/")];
  const available =
    (src.startsWith("/images/") || src.startsWith("./images/")) &&
    !src.includes("..") &&
    __LOCAL_IMAGES__.includes(src) &&
    failed !== src;
  return (
    <span className={"media " + className} style={{ aspectRatio }}>
      {available ? (
        <>
          {source?.url ? (
            <a
              className="media-source-link"
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Mở nguồn ảnh: " + source.credit}
            >
              <img
                src={src}
                alt={alt}
                loading={eager ? "eager" : "lazy"}
                style={{ objectPosition: position }}
                onError={() => setFailed(src)}
              />
            </a>
          ) : (
            <img
              src={src}
              alt={alt}
              loading={eager ? "eager" : "lazy"}
              style={{ objectPosition: position }}
              onError={() => setFailed(src)}
            />
          )}
          {children}
        </>
      ) : (
        import.meta.env.DEV && <small>{src.split("/").pop()}</small>
      )}
    </span>
  );
}
export default function Photo({ id, background = false, ...props }) {
  return (
    <ImageWithFallback key={id} {...images[id]} {...props}>
      {!background && <Credit id={id} />}
    </ImageWithFallback>
  );
}
