import { useEffect, useState } from "react";
import { recipes } from "../../data/site";
import { handleRovingKeyDown } from "../../lib/a11y";
import { useInView, useReducedMotion } from "../../lib/hooks";
import { PauseIcon, PlayIcon } from "../ui/Icons";
import { ForgeMedia } from "./ForgeMedia";
import { SectionHead } from "./SectionHead";

const STEP_MS = 3600;
const RECIPE_TAB_IDS = recipes.map((entry) => `recipe-tab-${entry.id}`);

export function ForgeBench() {
  const [recipeIndex, setRecipeIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document === "undefined" ? true : !document.hidden,
  );
  const reduced = useReducedMotion();
  const { ref: sectionRef, inView } = useInView<HTMLElement>("0px", 0.12);
  const recipe = recipes[recipeIndex] ?? recipes[0];
  const step = recipe.steps[stepIndex] ?? recipe.steps[0];

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (!playing || reduced || !inView || !pageVisible) return;
    const timer = window.setInterval(() => {
      setStepIndex((value) => (value + 1) % recipe.steps.length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [playing, reduced, inView, pageVisible, recipe.steps.length]);

  const pickRecipe = (index: number) => {
    setRecipeIndex(index);
    setStepIndex(0);
    setPlaying(false);
  };

  const pickStep = (index: number) => {
    setStepIndex(index);
    setPlaying(false);
  };

  const progress = (stepIndex + 1) / recipe.steps.length;

  return (
    <section ref={sectionRef} className="sec sec--bench" id="bench" aria-labelledby="bench-title">
      <div className="container">
        <SectionHead
          no="02"
          latin="THE FORGE PROCESS"
          title={
            <span id="bench-title">
              AI 负责画，
              <br />
              工具负责<em>对</em>。
            </span>
          }
          lede="最贵的不是生成一张图，而是把一张图变成每一帧都能进引擎的资产。三条真实路线，每一步都有实物、有数字、有输出。"
        />

        <div className="bench" data-reveal>
          <div className="bench__recipes" role="tablist" aria-label="选择一条锻造路线">
            {recipes.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                role="tab"
                id={`recipe-tab-${entry.id}`}
                aria-selected={index === recipeIndex}
                aria-controls="bench-panel"
                tabIndex={index === recipeIndex ? 0 : -1}
                className={index === recipeIndex ? "is-active" : ""}
                onClick={() => pickRecipe(index)}
                onKeyDown={(event) =>
                  handleRovingKeyDown(
                    event,
                    index,
                    recipes.length,
                    pickRecipe,
                    RECIPE_TAB_IDS,
                    "horizontal",
                  )
                }
              >
                <span>{entry.no}</span>
                <strong>{entry.label}</strong>
                <small>{entry.latin}</small>
              </button>
            ))}
          </div>

          <div
            className="bench__body"
            id="bench-panel"
            role="tabpanel"
            aria-labelledby={`recipe-tab-${recipe.id}`}
          >
            <aside className="bench__aside">
              <ol className="bench__steps">
                {recipe.steps.map((entry, index) => {
                  const selected = index === stepIndex;
                  return (
                    <li key={entry.title}>
                      <button
                        type="button"
                        className={selected ? "is-active" : ""}
                        aria-current={selected ? "step" : undefined}
                        onClick={() => pickStep(index)}
                      >
                        <span className="bench__stepno">0{index + 1}</span>
                        <span className="bench__steptext">
                          <strong>{entry.title}</strong>
                          <small>{entry.meta}</small>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div className="bench__progress" aria-hidden="true">
                <i style={{ transform: `scaleX(${progress})` }} />
              </div>
              <button
                type="button"
                className="bench__play"
                onClick={() => setPlaying((value) => !value)}
                aria-pressed={playing}
                disabled={reduced}
              >
                {playing && !reduced ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
                {playing && !reduced ? "暂停演示" : "自动演示"}
              </button>
            </aside>

            <div className="bench__main">
              <div className="bench__bar">
                <span>
                  RECIPE {recipe.no} · {recipe.latin}
                </span>
                <span>
                  STEP 0{stepIndex + 1} / 0{recipe.steps.length}
                </span>
              </div>
              <div className="bench__stage" key={`${recipe.id}-${stepIndex}`}>
                <ForgeMedia
                  asset={step.media}
                  alt={`${step.title}：${step.body}`}
                  fit={step.media.kind === "video" ? "cover" : "contain"}
                  className="bench__media"
                />
                <i className="corner corner--tl" aria-hidden="true" />
                <i className="corner corner--tr" aria-hidden="true" />
                <i className="corner corner--bl" aria-hidden="true" />
                <i className="corner corner--br" aria-hidden="true" />
              </div>
              <div className="bench__note" aria-live="polite">
                <div className="bench__notehead">
                  <h3>{step.title}</h3>
                  <span>{step.meta}</span>
                </div>
                <p>{step.body}</p>
              </div>
              <dl className="bench__metrics">
                {recipe.metrics.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
