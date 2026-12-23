import { useState, useEffect, useRef } from "react";
import { events, sections, chapters, places, sources } from "../data";
import Photo, { Credit, CreditDirectory } from "./Media";
import { Brand } from "./Explore";
import { ArrowUp, X } from "lucide-react";
export const years = [
  "1558",
  "1809",
  "1837",
  "1945",
  "1954",
  "1968",
  "1972-05",
  "1972-06",
  "1975-03",
  "1975-04",
  "1976",
  "1989",
  "2024",
  "2025",
];
function Reading({ refs, label, hideFirstHeading = false }) {
  return (
    <div className="reading">
      {label && <h3>{label}</h3>}
      {refs.map(([n, index], position) => {
        const { title, blocks } = sections[n];
        return (
          <div key={n + "-" + index}>
            {index == null && position > 0 && <h3>{title}</h3>}
            {(index == null ? blocks : [blocks[index]]).map(
              ({ heading, html }, i) => (
                <div key={i}>
                  {heading && !(hideFirstHeading && !position && !i) && <h4>{heading}</h4>}
                  <div dangerouslySetInnerHTML={{ __html: html }} />
                </div>
              ),
            )}
          </div>
        );
      })}
    </div>
  );
}
function SourceDirectory() {
  const dialog = useRef(null);
  return (
    <>
      <button className="source-trigger" onClick={() => dialog.current.showModal()}>
        Tư liệu tham khảo
      </button>
      <dialog ref={dialog} className="source-directory" aria-labelledby="source-title">
        <div className="credit-heading">
          <h3 id="source-title">Tư liệu tham khảo</h3>
          <button className="circle" aria-label="Đóng tư liệu tham khảo" onClick={() => dialog.current.close()}>
            <X />
          </button>
        </div>
        <p>Các liên kết dùng để đối chiếu nội dung lịch sử, văn hóa và địa lý trong website.</p>
        <div className="source-list">
          {Object.entries(sources).map(([id, source]) => (
            <a key={id} href={source.url} target="_blank" rel="noopener noreferrer">
              <strong>{id}</strong>
              <span>{source.name}</span>
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
export function Timeline() {
  const [active, set] = useState(0);
  const list = useRef();
  useEffect(() => {
    let observer;
    function observe() {
      observer?.disconnect();
      const inset = Math.floor(window.innerHeight * 0.48);
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) set(Number(e.target.dataset.index));
          }),
        { rootMargin: "-" + inset + "px 0px" },
      );
      Array.from(list.current.children).forEach((el) => observer.observe(el));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);
  return (
    <section id="lich-su" className="wrap timeline">
      <h2>Dòng chảy thời gian</h2>
      <div className="split">
        <div className="stickyPhoto">
          {years.map((id, i) => (
            <Photo key={id} id={id} className={active === i ? "on" : ""} />
          ))}
        </div>
        <div ref={list}>
          {events.map(([date, title, desc], i) => (
            <article
              data-index={i}
              className={active === i ? "selected" : ""}
              key={date}
            >
              <Photo id={years[i]} />
              <time>{date}</time>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
      <Reading label="Bảng sự kiện và tư liệu đối chiếu" refs={[[4]]} />
    </section>
  );
}
function Chapter({ index }) {
  const [photo, title, , ...ids] = chapters[index];
  // The other blocks appear in the destination stories and tourism figures.
  const refs = ids.flatMap((n) => {
    if (n === 3)
      return [
        [3, 0],
        [3, 1],
      ];
    if (n === 9)
      return [
        [9, 0],
        [9, 2],
        [9, 5],
        [9, 6],
      ];
    return [[n]];
  });
  return (
    <section
      className={index % 2 ? "wrap chapter reverse" : "wrap chapter"}
      id={
        [
          "gioi-thieu",
          "hinh-thanh",
          "con-nguoi",
          "van-hoa",
          "du-lich",
          "dac-san",
          "giao-duc",
          "hoa-binh",
          "hom-nay",
        ][index]
      }
    >
      <Photo id={photo} />
      <div>
        <h2>{title}</h2>
        <Reading refs={refs} />
      </div>
      {index === 4 && (
        <div className="tour">
          {places.slice(8, 11).map((p) => (
            <figure id={p.id} key={p.id}>
              <Photo id={p.id} />
              <figcaption>{p.title}</figcaption>
              <Reading refs={p.refs} hideFirstHeading />
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
export default function Stories() {
  return (
    <>
      <Chapter index={0} />
      <Chapter index={1} />
      <Timeline />
      <section id="di-tich">
        {places.slice(0, 8).map(({ id, title, refs, year, topic }, i) => {
          return (
            <article
              key={id}
              id={id}
              className={
                "story wrap" +
                (i % 2 === 0 ? " reverse" : "") +
                (i === 0 || i === 4 ? " dark feature" : "")
              }
            >
              <Photo id={id} />
              <div>
                <small>{year || topic}</small>
                <h2>{title}</h2>
                <Reading refs={refs} hideFirstHeading={refs[0][0] === 6} />
              </div>
            </article>
          );
        })}
        <div className="wrap supplement">
          <Reading
            refs={[
              [5, 6],
              [6, 7],
            ]}
          />
        </div>
      </section>
      {[2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Chapter index={i} key={i} />
      ))}
      <section className="dark ending" id="ket">
        <Photo id="ket" background />
        <div className="wrap">
          <h2>
            Quảng Trị
            <br />
            Khát vọng hòa bình
          </h2>
          <Reading refs={[[15]]} label="Niềm tự hào quê hương" />
          <footer>
            <div>
              <Credit id="ket" />
              <p className="image-credit">
                <strong>Về hình ảnh minh họa</strong>
                Một số hình ảnh trên trang được tạo bằng trí tuệ nhân tạo (AI)
                để minh họa nội dung. Những hình ảnh này có thể khác với thực tế
                và không phải là ảnh tư liệu lịch sử.
              </p>
              <CreditDirectory />
              <SourceDirectory />
            </div>
            <div className="flex items-center justify-between">
              <Brand />
              <a href="#trang-chu" aria-label="Về đầu trang" className="circle">
                <ArrowUp />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
