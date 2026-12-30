"""Render evaluation plots from the actual training report."""
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from campus.dataset import ROOT

def render():
    report = json.loads((ROOT / "artifacts/metrics.json").read_text())
    fig, (ax, bx, cx) = plt.subplots(1, 3, figsize=(13.5, 4.4), layout="constrained")
    history = report["history"]
    epochs = range(1, len(history["loss"]) + 1)
    ax.plot(epochs, history["loss"], label="Training", color="#176a5a", linewidth=2)
    ax.plot(epochs, history["val_loss"], label="Validation", color="#516c89", linewidth=2)
    ax.axvline(report["best_epoch"], ls="--", linewidth=1, color="#9ca3af", label="Best epoch")
    ax.set(xlabel="Epoch", ylabel="Binary cross-entropy", title="Learning curves")
    ax.legend(frameon=False, fontsize=9)
    matrix = report["test"]["confusion_matrix"]
    bx.imshow(matrix, cmap="Greens", vmin=0, vmax=max(max(row) for row in matrix))
    for i, row in enumerate(matrix):
        for j, val in enumerate(row):
            bx.text(j, i, str(val), ha="center", va="center", color="white" if val > 300 else "#172637", fontsize=17)
    bx.set(title=f"Test confusion matrix (n={report['splits']['test']})", xlabel="Predicted class", ylabel="Actual class",
           xticks=[0, 1], yticks=[0, 1])
    vals = [report[k]["accuracy"]*100 for k in ["test", "rule_baseline", "majority_baseline"]]
    bars = cx.barh(["ANN", "Reference rule", "Majority class"], vals, color=["#176a5a", "#516c89", "#99a8b6"])
    cx.set(xlim=(0, 112), xlabel="Accuracy (%)", title="Held-out comparison")
    cx.invert_yaxis()
    cx.bar_label(bars, fmt="%.2f%%", padding=3, fontsize=10)
    fig.suptitle("Campus Affiliation AI | Synthetic educational experiment", fontsize=15, fontweight="bold")
    for axis in (ax, cx):
        axis.spines[["top", "right"]].set_visible(False)
        axis.grid(axis="x" if axis is cx else "y", alpha=.15)
        axis.set_axisbelow(True)
    fig.savefig(ROOT / "artifacts/evaluation.png", dpi=120)
    plt.close(fig)

if __name__ == "__main__":
    render()
