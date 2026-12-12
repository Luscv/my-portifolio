---
title: Demand Forecasting & Inventory Replenishment
shortTitle: Import Planning & Demand Forecasting
abstract: "PlanImport compares three approaches to import planning. The global LightGBM reduced five-month WAPE from 37.20% to 31.16% versus a moving average, and a historical simulation tested how forecast errors affect safety stock."
discipline: Forecasting & operations
order: 1
tier: legendary
track: forecasting
metrics:
  - { value: "31.16%", label: "5-month WAPE" }
  - { value: "90.3%", label: "coverage, sim." }
status: Documented project
statusDetail: "The public repository includes sanitized code and aggregate results from the original study. Operational parameters are illustrative; the original data, trained models, and private integrations are not included."
tags: [Python, SQL, LightGBM, Temporal backtesting, Inventory simulation]
visual: forecast
links:
  - label: "PlanImport on GitHub"
    url: "https://github.com/Luscv/PlanImport"
  - label: "Modeling decisions and validation"
    url: "https://github.com/Luscv/PlanImport/blob/main/reports/metodologia.md"
  - label: "Detailed forecasting results"
    url: "https://github.com/Luscv/PlanImport/blob/main/reports/avaliacao.md"
  - label: "Replenishment simulation"
    url: "https://github.com/Luscv/PlanImport/blob/main/reports/reposicao.md"
---

## Context & problem

How much should you order today when replenishment takes months and stockouts can hide demand? PlanImport separates two decisions: **how much demand to expect** and **how much safety stock to hold** against forecast error.

## Data & approach

Each time series groups equivalent items for planning. The monthly history distinguishes observed zeros from periods before the first positive observation. Availability signals help identify where observed volumes may understate demand. They do not tell us how much demand went unobserved. The evaluation therefore includes a separate analysis excluding months with nonpositive opening stock, a full stockout, or unknown availability.

## Methods & implementation

- **M0: Moving average.** Repeats the average of the last three closed months.
- **M1: Availability-adjusted heuristic.** Uses six months of history, with stock availability and seasonal adjustments.
- **M2: Global LightGBM.** Fits one Tweedie regression model per horizon for the next five months. Each model learns from multiple series using lagged features, rolling statistics, availability signals, and calendar variables. Inactive series receive a zero forecast.

The public code includes illustrative SQL, Python data preparation, training, backtesting, and local purchase-suggestion generation. Experiments with separate models for frequent and intermittent demand helped motivate the shared model. The final evaluation still checks those groups separately.

## Experiments & validation

The backtest splits training and test data by target month, selects the number of trees on temporal blocks within training, and compares methods only on common observations. The five-month comparison also requires all five horizons for the same forecast origin. A truncation test checks that removing future months does not change earlier features. A strictly prospective replay would additionally rebuild the training cutoff for each forecast origin and use records as they existed at that date.

## Forecast results

| Metric | M0 | M1 | M2 |
| --- | ---: | ---: | ---: |
| Monthly WAPE | 53.71% | 62.37% | **48.23%** |
| Five-month cumulative WAPE | 37.20% | 42.78% | **31.16%** |
| Five-month cumulative bias | +4.92% | +18.63% | **+1.86%** |

The five-month cumulative WAPE fell **16% relative to M0** and **27% relative to M1**. The improvement was not uniform: on intermittent series, the M1 heuristic had lower five-month WAPE than LightGBM (**42.71% vs. 46.57%**). On inactive series, the zero rule missed reactivations.

## From forecasts to purchase suggestions

The policy sums expected demand during the replenishment window, adds safety stock calibrated from historical errors, and subtracts available stock. In the documented simulation of **windows with positive demand**, the M2 policy calibrated at the 90% quantile covered **90.3%** of windows in full, compared with **70.8%** for M1. Relative excess stock was **76.1%** for M2 and **75.7%** for M1. The calibration quantile is a policy setting; coverage is an observed simulation result.

## Limitations & future work

The results are **historical estimates**, not measured savings or attained service levels. The inventory simulation lacks a complete history of orders in transit. The public release preserves aggregate results and sanitized code but cannot reproduce the original evaluation without the excluded inputs. Automated integration with an inventory system, recurring retraining, and monitoring remain outside the public implementation.
