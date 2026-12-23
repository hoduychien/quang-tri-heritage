import { useState, useEffect, useRef, useLayoutEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Maximize, Minimize, Presentation } from "lucide-react";
import { slides, slideData, events, number } from "./data";
import Explore, { Arrows } from "./components/Explore";
import Stories, { years } from "./components/Stories";
import Photo from "./components/Media";
gsap.registerPlugin(ScrollTrigger);
function useMotion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
      const scroll = isTouchDevice
        ? { on() {}, destroy() {} }
        : new Lenis({
            anchors: true,
            lerp: 0.22,
            autoRaf: true,
            allowNestedScroll: true,
          });
      scroll.on("scroll", ScrollTrigger.update);
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 1 } })
        .from(".back .media", { scale: 1.08, duration: 1.4 }, 0)
        .from("h1 b", { yPercent: 105, stagger: 0.12 }, 0)
        .from(".headline p", { y: 16, opacity: 0 }, 0.25)
        .from(".locations a", { y: 14, opacity: 0, stagger: 0.09 }, 0.36)
        .from(".preview", { clipPath: "inset(100% 0 0 0)" }, 0.4)
        .from(".bar", { y: 25, opacity: 0 }, 0.53);
      gsap.to(".back", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      const scrub = (trigger, start = "top 96%", end = "top 42%") => ({
        trigger,
        start,
        end,
        scrub: 0.35,
      });
      gsap.to(".headline", {
        yPercent: 35,
        opacity: 0,
        ease: "none",
        scrollTrigger: scrub(".hero", "top top", "55% top"),
      });
      gsap.from(".cards", {
        y: 90,
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: scrub(".deck", "top 98%", "top 28%"),
      });
      const reveal = (target, children) =>
        gsap.from(children, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: target,
            start: "top 91%",
            toggleActions: "play none none reset",
          },
        });
      gsap.utils
        .toArray(
          ".lead, .chapter > div:not(.tour), .story > div, .ending > div",
        )
        .forEach((copy) => {
          reveal(copy, copy.querySelectorAll(":scope > :is(h2,p,small,.tag)"));
        });
      gsap.utils
        .toArray(
          ".chapter > .media, .story > .media, .ending > .media, .stickyPhoto",
        )
        .forEach((frame) => {
          const full = frame.parentElement.classList.contains("ending");
          const reverse = frame.parentElement.classList.contains("reverse");
          gsap.fromTo(
            frame,
            {
              clipPath: full
                ? "inset(10% 16% 10% 16% round 32px)"
                : reverse
                  ? "inset(0% 0% 0% 85% round 18px)"
                  : "inset(0% 85% 0% 0% round 18px)",
            },
            {
              clipPath: full
                ? "inset(0% 0% 0% 0% round 0px)"
                : "inset(0% 0% 0% 0% round 18px)",
              ease: "power1.out",
              scrollTrigger: scrub(
                frame.parentElement.classList.contains("split")
                  ? frame.parentElement
                  : frame,
              ),
            },
          );
          const image = frame.querySelector(":scope > img");
          if (full && image)
            gsap.fromTo(
              image,
              { scale: 1.16, yPercent: -5 },
              {
                scale: 1.06,
                yPercent: 3,
                ease: "none",
                scrollTrigger: scrub(frame, "top bottom", "bottom top"),
              },
            );
        });
      gsap.utils
        .toArray(".tour figure, .timeline article time, .timeline > h2")
        .forEach((el) => reveal(el, el));
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(document.querySelector("main"));
      return () => {
        observer.disconnect();
        scroll.destroy();
      };
    });
    return () => mm.revert();
  }, []);
}
function Slide({ page, outgoing }) {
  const { index, event } = page;
  const [photo, desc] = slideData[index];
  return (
    <div
      className={outgoing ? "slide outgoing" : "slide incoming"}
      aria-hidden={outgoing}
    >
      <Photo id={index === 5 ? years[event] : photo} eager />
      <div>
        <h2>{index === 5 ? events[event][0] : slides[index][1]}</h2>
        <p>{index === 5 ? events[event].slice(1).join(" – ") : desc}</p>
      </div>
    </div>
  );
}
function Overlay({ show, close, present }) {
  const dialog = useRef();
  const [{ page, previous, direction }, navigate] = useState({
    page: { index: 0, event: 0 },
    direction: 1,
  });
  const { index, event } = page;
  const [full, fullscreen] = useState(false);
  const [error, report] = useState(false);
  const move = (d) =>
    navigate((state) => {
      const { index, event } = state.page;
      const within = index === 5 && events[event + d];
      if (!within && !slides[index + d]) return state;
      const next = within
        ? { index, event: event + d }
        : {
            index: index + d,
            event: d < 0 && index === 6 ? events.length - 1 : 0,
          };
      return { page: next, previous: state.page, direction: d };
    });
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    const update = () => {
      if (!document.fullscreenElement) close();
      else fullscreen(true);
    };
    document.addEventListener("fullscreenchange", update);
    return () => {
      document.removeEventListener("fullscreenchange", update);
      node.close();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      onCancel={close}
      onKeyDown={(e) => {
        if (!show || e.target.matches("input,select,textarea")) return;
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="wrap overlay">
        <div className="flex justify-end gap-4 items-center">
          {error && "Trình duyệt chưa hỗ trợ toàn màn hình."}
          {show && (
            <button
              aria-label={full ? "Thoát toàn màn hình" : "Toàn màn hình"}
              onClick={async () => {
                try {
                  if (full) await document.exitFullscreen();
                  else await document.documentElement.requestFullscreen();
                } catch {
                  report(true);
                }
              }}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          <button
            className="circle"
            aria-label="Đóng"
            onClick={() => {
              if (full) document.exitFullscreen();
              close();
            }}
          >
            <X />
          </button>
        </div>
        {show ? (
          <>
            <div
              className="stage"
              aria-live="polite"
              style={{ "--direction": direction }}
            >
              {previous && (
                <Slide
                  key={previous.index + "-" + previous.event}
                  page={previous}
                  outgoing
                />
              )}
              <Slide key={index + "-" + event} page={page} outgoing={false} />
            </div>
            <div className="flex justify-between items-center gap-5">
              {number(index + 1)} / {slides.length}
              <span className="slide-progress">
                <span
                  style={{
                    transform:
                      "scaleX(" +
                      (index +
                        (index === 5 ? (event + 1) / events.length : 1)) /
                        slides.length +
                      ")",
                  }}
                />
              </span>
              <Arrows move={move} />
            </div>
          </>
        ) : (
          <nav>
            {Object.entries({
              "trang-chu": "Trang chủ",
              "dia-danh": "Địa danh",
              "gioi-thieu": "Giới thiệu",
              "hinh-thanh": "Cội nguồn",
              "lich-su": "Dòng thời gian",
              "di-tich": "Di tích lịch sử",
              "van-hoa": "Văn hóa và con người",
              "du-lich": "Du lịch",
              "dac-san": "Ẩm thực",
              "giao-duc": "Giáo dục",
              "hom-nay": "Quảng Trị hôm nay",
              ket: "Khát vọng hòa bình",
            }).map(([id, name]) => (
              <a key={id} href={"#" + id} onClick={close}>
                {name}
              </a>
            ))}
            <button className="flex gap-3 items-center" onClick={present}>
              <Presentation />
              Trình chiếu
            </button>
          </nav>
        )}
      </div>
    </dialog>
  );
}
export default function App() {
  useMotion();
  const [mode, set] = useState("");
  const present = () => set("slides");
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <main>
      <Explore menu={() => set("menu")} present={present} />
      <Stories />
      {mode && (
        <Overlay
          show={mode === "slides"}
          present={present}
          close={() => set("")}
        />
      )}
    </main>
  );
}
