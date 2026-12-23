import { useState, useRef, useEffect } from "react";
import Select from "react-select";
import {
  MapPin,
  CalendarDays,
  Layers,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Search,
  Landmark,
  Menu,
  Presentation,
} from "lucide-react";
import Photo, { Credit } from "./Media";
import { places, featured, normalize, number } from "../data";

const fields = [
  ["title", "Địa danh", MapPin],
  ["year", "Mốc lịch sử", CalendarDays],
  ["topic", "Chủ đề", Layers],
].map(([key, label, Icon]) => ({
  key,
  label,
  Icon,
  options: [
    { value: "", label: "Tất cả · " + label },
    ...[...new Set(places.map((p) => p[key]).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, "vi"))
      .map((value) => ({ value, label: value })),
  ],
}));

function DropdownIndicator() {
  return <ChevronDown size={16} />;
}
export function Brand() {
  return (
    <a className="brand flex items-center gap-3" href="#trang-chu">
      <Landmark size={32} />
      Quảng Trị
    </a>
  );
}
export function Arrows({ move }) {
  return (
    <div className="flex gap-2">
      <button className="circle" aria-label="Trước" onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <button className="circle" aria-label="Tiếp theo" onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}
function SiteHeader({ menu, present }) {
  const header = useRef(null);
  useEffect(() => {
    const node = header.current;
    function updateBackground() {
      node.classList.toggle("away", window.scrollY > 4);
    }
    updateBackground();
    window.addEventListener("scroll", updateBackground, { passive: true });
    return () => window.removeEventListener("scroll", updateBackground);
  }, []);
  return (
    <header ref={header} className="site-header">
      <div className="wrap flex justify-between items-center">
        <Brand />
        <nav className="hidden lg:flex gap-10">
          <a href="#dia-danh">Địa danh</a>
          <a href="#lich-su">Lịch sử</a>
          <a href="#van-hoa">Văn hóa</a>
          <a href="#du-lich">Du lịch</a>
        </nav>
        <div className="flex gap-6 items-center">
          <button
            className="flex items-center gap-2"
            onClick={present}
            aria-label="Trình chiếu"
          >
            <Presentation size={19} />
            <span className="hidden sm:inline">Trình chiếu</span>
          </button>
          <button className="circle" onClick={menu} aria-label="Mở trình đơn">
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Explore({ menu, present }) {
  const [active, set] = useState(0);
  const [filters, filter] = useState({});
  const [query, search] = useState("");
  const [start, shift] = useState(0);
  const touch = useRef(null);
  const results = places.filter(
    (p) =>
      fields.every(({ key }) => !filters[key] || filters[key] === p[key]) &&
      normalize(p.title).includes(normalize(query)),
  );
  const move = (d) => shift((start + d + results.length) % results.length);
  const current = featured[active];
  const reset = () => {
    filter({});
    search("");
    shift(0);
  };
  return (
    <>
      <SiteHeader menu={menu} present={present} />
      <section id="trang-chu" className="hero dark">
        <div className="back">
          <Photo id="quang-tri-hero" eager background />
        </div>
        <div className="wrap heroInner">
          <div className="headline">
            <h1>
              <span>
                <b>Quảng Trị</b>
              </span>
              <span>
                <b>Dấu ấn lịch sử</b>
              </span>
            </h1>
            <p>Đất lửa anh hùng – Khát vọng hòa bình.</p>
          </div>
          <div className="lower flex justify-between items-end">
            <div className="locations">
              {featured.map((p, i) => (
                <a
                  key={p.id}
                  href={"#" + p.id}
                  onMouseEnter={() => set(i)}
                  onFocus={() => set(i)}
                  className={active === i ? "active" : ""}
                >
                  <span>{p.title.split(" – ")[0]}</span>
                  {p.year}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
            <div className="preview">
              <a href={"#" + current.id} aria-label={current.title}>
                {featured.map((p) => (
                  <Photo
                    id={p.id}
                    eager
                    key={p.id}
                    className={p === current ? "on" : ""}
                  />
                ))}
                <span className="preview-caption">
                  {featured.map((p) => (
                    <span key={p.id} aria-hidden={p !== current}>
                      {p.title.split(" – ")[0]}
                    </span>
                  ))}
                </span>
              </a>
              <div className="flex justify-between items-center">
                <span>
                  {number(active + 1)} <i>/ 03</i>
                </span>
                <Arrows move={(d) => set((active + d + 3) % 3)} />
              </div>
            </div>
          </div>
          <form
            className="bar"
            onSubmit={(e) => {
              e.preventDefault();
              search("");
              shift(0);
              location.hash = "dia-danh";
              document.getElementById("dia-danh").scrollIntoView();
            }}
          >
            {fields.map(({ key, label, Icon, options }) => (
              <div className="filter-field" key={key}>
                <label htmlFor={"filter-" + key}>
                  <Icon />
                </label>
                <Select
                  inputId={"filter-" + key}
                  aria-label={label}
                  unstyled
                  className="filter-select"
                  classNamePrefix="explore"
                  components={{ DropdownIndicator, IndicatorSeparator: null }}
                  options={options}
                  placeholder={label}
                  value={
                    options.find(
                      (item) => item.value === filters[key] && item.value,
                    ) ?? null
                  }
                  isSearchable={key === "title"}
                  filterOption={(item, query) =>
                    normalize(item.label).includes(normalize(query))
                  }
                  noOptionsMessage={() => "Không tìm thấy địa danh"}
                  screenReaderStatus={({ count }) => count + " lựa chọn"}
                  menuPlacement="auto"
                  classNames={{
                    menu: () => key === "title" ? "place-menu" : "",
                  }}
                  menuPosition="fixed"
                  menuPortalTarget={document.body}
                  maxMenuHeight={280}
                  onChange={({ value }) => {
                    shift(0);
                    filter({ ...filters, [key]: value });
                  }}
                />
              </div>
            ))}
            <button>
              Khám phá <ArrowRight />
            </button>
          </form>
          <Credit id="quang-tri-hero" />
        </div>
      </section>
      <section id="dia-danh" className="wrap gallery">
        <div className="lead">
          <span className="tag">Địa danh</span>
          <h2>
            Những nơi
            <br />
            lưu giữ ký ức
          </h2>
          <p>
            Mỗi địa danh là một câu chuyện về con người và vùng đất Quảng Trị.
          </p>
          <label className="search flex gap-3">
            <Search />
            <input
              type="search"
              value={query}
              placeholder="Tìm địa danh"
              aria-label="Tìm địa danh"
              onChange={(e) => {
                search(e.target.value);
                shift(0);
              }}
            />
          </label>
          {(query || Object.values(filters).some(Boolean)) && (
            <button className="mt-4 underline" onClick={reset}>
              Xóa bộ lọc ({results.length})
            </button>
          )}
        </div>
        <div
          className="deck"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (results.length && Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
          }}
          onKeyDown={(e) => {
            if (results.length && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault();
              move(e.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <div className="cards" aria-live="polite">
            {!results.length && (
              <p>Không tìm thấy địa danh phù hợp. Hãy thử xóa bộ lọc.</p>
            )}
            {results.slice(0, 3).map((_, i) => {
              const p = results[(start + i) % results.length];
              return (
                <a className="card" key={i} href={"#" + p.id}>
                  <div key={p.id}>
                    <Photo id={p.id === "van-hoa" ? "le-hoi" : p.id} />
                    <small>{p.year || p.topic}</small>
                    <h3 className="card-title">
                      <span>{p.title}</span>
                      {/* Reserve the tallest title at this column's actual width. */}
                      {results.map(({ id, title }) => (
                        <span key={id} aria-hidden="true">
                          {title}
                        </span>
                      ))}
                    </h3>
                  </div>
                </a>
              );
            })}
          </div>
          {results.length > 1 && (
            <div className="flex justify-end gap-5 items-center mt-8">
              {number(start + 1)} / {number(results.length)}
              <Arrows move={move} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
