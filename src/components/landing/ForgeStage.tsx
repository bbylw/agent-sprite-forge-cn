import { useState } from "react";
import { stageDemos } from "../../data/site";
import { ForgeMedia } from "./ForgeMedia";
import { GridIcon } from "../ui/Icons";

export function ForgeStage() {
  const [active, setActive] = useState(0);
  const [grid, setGrid] = useState(false);
  const demo = stageDemos[active] ?? stageDemos[0];

  return (
    <div className={`fstage ${grid ? "is-grid" : ""}`}>
      <div className="fstage__bar">
        <span className="fstage__live">
          <i aria-hidden="true" />
          LIVE FORGE
        </span>
        <span className="fstage__sheet">SHEET {demo.no} / 04</span>
        <button
          type="button"
          className={`fstage__gridbtn ${grid ? "is-on" : ""}`}
          onClick={() => setGrid((value) => !value)}
          aria-pressed={grid}
        >
          <GridIcon size={14} />
          <span>像素网格</span>
        </button>
      </div>

      <div className="fstage__screen">
        <ForgeMedia
          asset={demo.media}
          alt={`${demo.name}：${demo.caption}`}
          priority
          className="fstage__media"
        />
        <span className="fstage__tag">{demo.tag}</span>
        <span className="fstage__latin">{demo.latin}</span>
        {grid ? <div className="fstage__grid" aria-hidden="true" /> : null}
        <i className="corner corner--tl" aria-hidden="true" />
        <i className="corner corner--tr" aria-hidden="true" />
        <i className="corner corner--bl" aria-hidden="true" />
        <i className="corner corner--br" aria-hidden="true" />
      </div>

      <div className="fstage__tabs" role="tablist" aria-label="选择实机片段">
        {stageDemos.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`stage-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls="forge-stage-screen"
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
          >
            <span>{item.no}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="fstage__readout">
        <dl className="fstage__specs">
          {demo.specs.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="fstage__palette" aria-label="该画面提取的主色">
          {demo.palette.map((color, index) => (
            <i key={`${demo.id}-${color}-${index}`} style={{ background: color }} title={color} />
          ))}
        </div>
      </div>
      <p className="fstage__caption">{demo.caption}</p>
    </div>
  );
}
