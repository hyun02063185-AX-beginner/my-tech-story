"use strict";

// 합성 예시 데이터. 장면 탐색은 이 배열의 길이를 사용한다.
const scenes = [
  {
    title: "센서는 주변 밝기를 측정한다",
    lead: "밝기 센서는 주변의 빛을 측정하고 그 결과를 밝기 값으로 나타낸다.",
    nodes: [{ id: "sensor", state: "밝기 값 생성", fresh: true }],
    links: [],
    caption: "밝기 센서의 역할은 주변의 빛을 값으로 바꾸는 것이다.",
    transition: "밝기 값으로 조명을 켤지 결정하려면, 센서의 값을 읽고 판단하는 제어기가 필요하다.",
    detail: "이 예시의 밝기 값은 빛이 강할수록 커진다. 값의 단위와 범위는 실제 센서의 종류와 설정에 따라 달라진다."
  },
  {
    title: "제어기는 밝기 값으로 판단한다",
    lead: "제어기는 센서에서 받은 값을 기준값과 비교해 조명을 켤지 판단한다.",
    nodes: [
      { id: "sensor", state: "밝기 값 생성" },
      { id: "controller", state: "기준값과 비교", fresh: true }
    ],
    links: [{ from: "sensor", to: "controller", label: "밝기 값", fresh: true }],
    caption: "밝기 센서에서 제어기로 측정값이 전달된다.",
    transition: "제어기가 내린 판단을 조명의 동작으로 바꾸려면, 조명으로 제어 신호를 보내야 한다.",
    detail: "이 예시에서는 측정값이 기준값 30보다 작으면 조명을 켜기로 정한다. 기준값 30은 동작을 설명하기 위해 정한 예시 값이다."
  },
  {
    title: "제어 신호가 조명을 켠다",
    lead: "밝기 값 20이 기준값 30보다 작으므로, 제어기는 조명에 켜기 신호를 보낸다.",
    nodes: [
      { id: "sensor", state: "측정값 20" },
      { id: "controller", state: "20 < 30" },
      { id: "lamp", state: "꺼짐 → 켜짐", fresh: true }
    ],
    links: [
      { from: "sensor", to: "controller", label: "밝기 값" },
      { from: "controller", to: "lamp", label: "켜기 신호", fresh: true }
    ],
    caption: "앞에서 사용한 밝기 값과 비교 규칙이 조명의 상태를 결정한다.",
    transition: "밝기 값이 35로 바뀐다면 제어기는 어떤 신호를 보낼까?",
    detail: "기준값이 30일 때 35는 켜기 조건을 만족하지 않는다. 이 예시에서는 그 경우 제어기가 끄기 신호를 보낸다고 가정한다."
  }
];

const components = {
  sensor: { slot: 0, name: "밝기 센서", icon: "M8 16h6l4-9 5 18 4-9h5" },
  controller: { slot: 1, name: "제어기", icon: "M10 11h20M10 20h20M10 29h20M17 8v6M24 17v6M15 26v6" },
  lamp: { slot: 2, name: "조명", icon: "M14 30h12M17 34h6M16 26v-3a9 9 0 1 1 8 0v3z" }
};

const narrow = matchMedia("(max-width: 1000px)");
const title = document.querySelector("#scene-title");
const diagram = document.querySelector("#diagram");
const details = document.querySelector("#details");
const detailsButton = document.querySelector("#open-details");
const positions = document.querySelectorAll("[data-position]");
const navigation = document.querySelectorAll("[data-step]");
let current = 0;

function svgElement(tag, attributes, label) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
  if (label !== undefined) element.textContent = label;
  return element;
}

// 예시 도형만 담당한다. 실제 스토리에 맞춰 이 함수와 components를 바꾼다.
function drawDiagram(scene) {
  const vertical = narrow.matches;
  const width = vertical ? 308 : 1200;
  const boxWidth = vertical ? 260 : 250;
  const boxHeight = vertical ? 84 : 110;
  const layout = (id) => {
    const { slot } = components[id];
    return vertical ? [24, 12 + slot * 132] : [58 + slot * 417, 52];
  };
  const last = Math.max(...scene.nodes.map(({ id }) => components[id].slot));
  const height = vertical ? 108 + last * 132 : 220;
  const svg = svgElement("svg", {
    viewBox: `0 0 ${width} ${height}`,
    class: vertical ? "diagram-narrow" : "diagram-wide",
    role: "img",
    "aria-labelledby": "diagram-title diagram-summary"
  });
  svg.append(
    svgElement("title", { id: "diagram-title" }, scene.title),
    svgElement("desc", { id: "diagram-summary" }, [
      ...scene.nodes.map(({ id, state }) => `${components[id].name}: ${state}.`),
      ...scene.links.map(({ from, to, label }) => `${components[from].name} → ${components[to].name}: ${label}.`)
    ].join(" "))
  );
  if (!vertical) {
    svg.append(svgElement("path", {
      class: "diagram-track diagram-guide",
      d: "M58 192H1142"
    }));
  }
  for (const { from, to, label, fresh } of scene.links) {
    const [fromX, fromY] = layout(from);
    const [toX, toY] = layout(to);
    const start = vertical ? [fromX + boxWidth / 2, fromY + boxHeight] : [fromX + boxWidth, fromY + boxHeight / 2];
    const end = vertical ? [toX + boxWidth / 2, toY] : [toX, toY + boxHeight / 2];
    const [x, y] = end;
    const modifier = fresh ? " is-new" : "";
    svg.append(
      svgElement("path", { class: "diagram-track" + modifier, d: `M${start.join(" ")}L${end.join(" ")}` }),
      svgElement("polygon", {
        class: "diagram-arrow" + modifier,
        points: vertical ? `${x},${y} ${x - 5},${y - 9} ${x + 5},${y - 9}` : `${x},${y} ${x - 10},${y - 5} ${x - 10},${y + 5}`
      }),
      svgElement("text", {
        class: "diagram-note" + modifier,
        x: vertical ? x + 12 : (start[0] + x) / 2,
        y: vertical ? (start[1] + y) / 2 + 4 : y - 15,
        "text-anchor": vertical ? "start" : "middle"
      }, label)
    );
  }
  for (const { id, state, fresh } of scene.nodes) {
    const [x, y] = layout(id);
    const { name, icon } = components[id];
    const modifier = fresh ? " is-new" : "";
    const group = svgElement("g", { "data-node": id, transform: `translate(${x} ${y})` });
    group.append(
      svgElement("rect", { class: "diagram-node" + modifier, width: boxWidth, height: boxHeight, rx: 10 }),
      svgElement("path", { class: "diagram-track" + modifier, d: icon, transform: `translate(15 ${vertical ? 21 : 35})` }),
      svgElement("text", { class: "diagram-name", x: 66, y: vertical ? 35 : 46 }, name),
      svgElement("text", { class: "diagram-note" + modifier, x: 66, y: vertical ? 59 : 76 }, state)
    );
    svg.append(group);
  }
  diagram.replaceChildren(svg);
}

function renderScene() {
  const scene = scenes[current];
  title.textContent = scene.title;
  document.querySelector("#scene-lead").textContent = scene.lead;
  document.querySelector("#diagram-caption").textContent = scene.caption;
  document.querySelector("#transition").textContent = scene.transition;
  document.querySelector("#detail-text").textContent = scene.detail;
  positions.forEach((position) => {
    position.textContent = `${current + 1} / ${scenes.length} 장면`;
  });
  navigation.forEach((button) => {
    const target = current + Number(button.dataset.step);
    button.disabled = target < 0 || target >= scenes.length;
  });
  drawDiagram(scene);
}

function openDetails() {
  if (!details.open) details.showModal();
}

navigation.forEach((button) => {
  button.addEventListener("click", () => {
    const target = current + Number(button.dataset.step);
    if (target < 0 || target >= scenes.length) return;
    current = target;
    renderScene();
    document.querySelector(".top-nav").scrollIntoView();
    title.focus({ preventScroll: true });
  });
});
detailsButton.addEventListener("click", openDetails);
details.addEventListener("close", () => detailsButton.focus());
document.addEventListener("keydown", (event) => {
  const editing = event.target instanceof Element &&
    event.target.closest("input, textarea, select, [contenteditable]");
  if (event.key.toLowerCase() === "p" && !event.ctrlKey && !event.altKey &&
      !event.metaKey && !event.repeat && !editing && !details.open) {
    event.preventDefault();
    openDetails();
  }
});
narrow.addEventListener("change", () => drawDiagram(scenes[current]));

renderScene();
