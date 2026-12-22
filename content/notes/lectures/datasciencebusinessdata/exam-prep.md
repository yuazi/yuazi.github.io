---
title: "Exam Prep - Discussion Cases and Drills"
tags:
  - dsbd
  - data-science
  - business-data
  - exam
  - master
date: 2026-12-22
---

[[/notes/lectures/datasciencebusinessdata/index|Back to Data Science for Business Data Index]]

> [!note] What this page is based on
> The lecture slides up to classification and the kick-off slides of the exercise. No old exam is known, so the priorities are my reading of what both decks say about the exam. The case and all numbers below are invented for practice.

## What is known about the exam

- Written exam, course language English. Length and aids are not on the slides.
- The first lecture says that discussions on relevance and context are the focus of the exam. The exercise adds: "not code. Show the business meaning of your results."
- All presentation topics of the exercise are part of the exam: outlier analysis, classification, clustering, regression and time series, association rules, and neural networks. The second round of presentations is on 1 February 2027.
- The wrap-up with exam preparation and Q&A is on 8 February 2027.

## Topics by priority

| Priority | Topic                                                                                                               | Be able to                                            | Note                         |
| :------- | :------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------- | :--------------------------- |
| 1        | Judging a use case: analysis type, sophistication, isolated tool or business model, benefit, pitfalls, organization | Apply the discussion questions to a new case          | y-02                         |
| 1        | Descriptive, predictive and prescriptive analytics, BIA layers, supervised and unsupervised learning                | Define, tell apart, give a business example           | y-03                         |
| 1        | Data quality, governance, roles, matrix organization, CRISP-DM                                                      | Recommend an organization for a company and defend it | y-05a                        |
| 1        | Classification metrics and the choice of a method                                                                   | Compute metrics and pick the one the case needs       | y-07                         |
| 2        | Outlier methods, LOF, concept drift                                                                                 | Explain which method finds which kind of outlier      | y-06                         |
| 2        | Tool types, AutoML, notebooks, workbenches, cloud                                                                   | Match a tool type to a team and a task                | y-04                         |
| 2        | Clustering, regression and time series, association rules, neural networks                                          | Explain idea, use and limits of each method           | exercise, slides not out yet |
| 3        | Adoption figures, barriers, history of AI terms, big data                                                           | Quote the main numbers and what follows from them     | y-02, y-03                   |

## Study order

1. Learn the discussion questions from y-02 and the six CRISP-DM phases until you can write them down without notes. They give every case answer its structure.
2. Work through the practice case below in 20 minutes, then compare.
3. Do the drills on paper.
4. For each method write one card: what it answers, a business example, what data it needs, how to evaluate it, where it fails. Add the cards for the missing topics after the presentations on 1 February.

## Practice case

> [!example] Case (invented)
> A company rents out construction machines from 40 branches. Machines fail in use, customers complain, and repairs are done by each branch in its own way. Sensor data exists for the newer half of the machines. Management wants "something with AI" that predicts failures. Finance already has two analysts who built reports on repair costs.

1. Is this a case for descriptive, predictive or prescriptive analytics?

> [!success]- Answer
> The request is predictive: which machine will fail soon, and why. The existing reports on repair costs are descriptive. A later step could be prescriptive, for example which machine to service on which day given workshop capacity. Start with a descriptive look at the failures, because it shows whether the data can support a prediction at all.

2. Judge the use case with the discussion questions from the lecture.

> [!success]- Answer
>
> - **Type and sophistication:** classification (fails within the next weeks, yes or no) on sensor and repair data. The railroad freight car case in the lecture is the closest example: sensors, wear estimates per component, predictions as a cloud service.
> - **Isolated application or business model:** at first an isolated application inside maintenance. It becomes part of the business model if the company sells guaranteed uptime.
> - **Benefit:** fewer failures at the customer and better planned workshops. Whether it pays off depends on the cost of a missed failure compared with an unnecessary inspection.
> - **Pitfalls:** only half of the machines have sensors, failures are rare, and each branch records repairs differently. A model built on past data does not know new machine types.
> - **Organization:** the prediction is useless if no branch reacts to it, so the maintenance process has to change too.

3. Which data quality problems do you expect? Use the four dimensions of Wang and Strong.

> [!success]- Answer
> Intrinsic: wrong or missing failure codes. Contextual: no sensor data for the older half, so the data is incomplete for the task. Representational: every branch names repairs in its own way. Accessibility: the data sits in 40 local systems, and nobody has the right to join it. Quality means fitness for use, so data that was good enough for the cost reports can still be too coarse for a prediction.

4. Who should do what? Recommend an organization.

> [!success]- Answer
> A matrix, as in the lecture. The business side names a data owner for the repair data and data stewards who agree on one set of failure codes. The two analysts stay close to the departments as linking pins. A small central competence center holds the data scientists and data managers and runs the shared data platform. A fully central team would lack knowledge of the machines, and 40 separate solutions would duplicate data, tools and methods.

5. Walk through the project with CRISP-DM.

> [!success]- Answer
> Business understanding: define what counts as a failure and what a missed one costs. Data understanding: explore sensor and repair data, check distributions and gaps. Data preparation: join the sources, unify the codes, build attributes per machine and week, standardize where the method needs it. Modeling: train several classifiers on training data and tune them on validation data. Evaluation: check recall and precision on test data and ask whether the result meets the business goal. Deployment: show the risk in the branch's planning tool, monitor the model and retrain it when machines or usage change.

6. The management asks for a no-code AutoML tool instead of data scientists. What do you answer?

> [!success]- Answer
> AutoML can automate preprocessing, model selection and tuning, and it is a cheap way to test whether there is a signal. It does not decide what a failure is, repair inconsistent codes, notice that half of the machines are missing, or change the maintenance process. In this case those are the hard parts. A sensible plan is a pilot with AutoML run by the analysts, with method support from a data scientist.

## Drills

### Drill 1: metrics for a rare class

A model checks 1,000 invoices, 50 of them fraudulent. It flags 100 invoices, 40 of them correctly. Compute accuracy, recall, precision, F-score and MCC. How does a model do that never flags anything?

> [!success]- Answer
> TP = 40, FN = 10, FP = 60, TN = 890.
>
> | Metric    | Value                                                                               |
> | :-------- | :---------------------------------------------------------------------------------- |
> | Accuracy  | $930/1000 = 0.93$                                                                   |
> | Recall    | $40/50 = 0.80$                                                                      |
> | Precision | $40/100 = 0.40$                                                                     |
> | F-score   | $2 \cdot 0.8 \cdot 0.4 / 1.2 \approx 0.53$                                          |
> | MCC       | $(40 \cdot 890 - 60 \cdot 10)/\sqrt{100 \cdot 50 \cdot 950 \cdot 900} \approx 0.54$ |
>
> The model that never flags anything has an accuracy of 0.95, which is higher, and a recall of 0. Accuracy is the wrong metric here. See [[/notes/lectures/datasciencebusinessdata/07-classification|y-07]].

### Drill 2: which metric does the business need?

In Drill 1 a missed fraud costs 2,000 € and checking a flagged invoice costs 50 €, whether it was fraud or not. Is the model worth using?

> [!success]- Answer
> With the model: 10 missed cases cost 20,000 €, and 100 checks cost 5,000 €, together 25,000 €. Without it: 50 missed cases cost 100,000 €. The model is worth it although 60 of 100 alarms are false. Misses are 40 times as expensive as checks, so recall matters more than precision, and an even lower threshold could pay off.

### Drill 3: Gini split

A node holds 5 "yes" and 5 "no". Split A gives (4 yes, 1 no) and (1 yes, 4 no). Split B gives (5 yes, 2 no) and (0 yes, 3 no). Which one does a tree choose by the Gini index $1 - \sum p_i^2$?

> [!success]- Answer
> Split A: both sides have $1 - 0.8^2 - 0.2^2 = 0.32$, so the weighted sum is 0.32. Split B: left $1 - (5/7)^2 - (2/7)^2 \approx 0.408$, right 0, weighted $0.7 \cdot 0.408 \approx 0.286$. The tree takes split B, because its weighted impurity is lower.

### Drill 4: logistic regression

A model for machine failure is $y = 1/(1 + e^{5 - 0.02t})$ with operating hours $t$. When is the probability 0.5? What do 50 more hours do to the odds?

> [!success]- Answer
> At $t = 5/0.02 = 250$ hours. Fifty more hours multiply the odds by $e^{0.02 \cdot 50} = e \approx 2.72$. The factor applies to the odds. The change in probability depends on where you start.

### Drill 5: find the outlier

A shop looks for unusual purchases with a boxplot of the amount. Name two kinds of outlier it will miss, and a method for each.

> [!success]- Answer
> A purchase of 60 € is normal in amount but odd if it happens at 4 a.m. in a branch that opens at 8: an outlier in a combination of attributes. A proximity- or density-based method such as LOF on several attributes can find it. An amount between two typical groups, for example 200 € when customers buy for about 20 € or about 500 €, lies in the middle of the range: again LOF or a cluster-based method. See [[/notes/lectures/datasciencebusinessdata/06-outlier-analysis|y-06]].

### Drill 6: association rules

> [!warning] Not from the slides yet
> This follows the standard definitions. Check them against the presentation on 1 February.

Of 200 receipts, 80 contain bread, 50 contain butter and 40 contain both. Compute support, confidence and lift of "bread → butter".

> [!success]- Answer
> Support $40/200 = 0.20$. Confidence $40/80 = 0.50$. Lift $0.50/(50/200) = 2$. Butter is twice as likely on a receipt with bread as on an average receipt. The rule describes what is bought together and says nothing about a cause.

### Drill 7: one k-means step

> [!warning] Not from the slides yet
> This follows the standard algorithm. Check it against the clustering presentation.

Points 1, 2, 6, 9 on a line, start centers 1 and 6. Do the assignment and the update until nothing changes.

> [!success]- Answer
> Assignment: {1, 2} to center 1, {6, 9} to center 6. New centers: 1.5 and 7.5. The next assignment gives the same groups, so the algorithm stops. The result depends on the start centers and on $k$, which you choose before. Attributes with large values dominate the distance unless you standardize them first.

## Short questions

1. Why is OLAP not advanced analytics?

> [!success]- Answer
> It gives interactive access to existing data along dimensions and builds no model. Advanced analytics is model-driven: a model is created from data with a method and then used for exploration or in an application. See [[/notes/lectures/datasciencebusinessdata/03-central-concepts|y-03]].

2. Only 26% of German enterprises use AI. Which barriers stand out, and what does a company need besides algorithms?

> [!success]- Answer
> Missing expertise (72%), uncertainty about legal consequences (62%) and data protection concerns (60%). A company needs people who know the business, the data and the systems, and clear rules on who may use which data. See [[/notes/lectures/datasciencebusinessdata/02-relevance-and-context|y-02]].

3. A model worked well for a year and now gets worse. What could have happened?

> [!success]- Answer
> Concept drift: the behavior behind the data changed, for example through new products, prices or customers. The model only knows the past. Monitoring after deployment should catch this, followed by retraining on recent data. A changed data source or a new coding of a field is the other thing to check.

4. Classification tree, random forest or logistic regression for a credit decision that has to be explained?

> [!success]- Answer
> A pruned tree gives rules that a customer can follow, and logistic regression gives probabilities with interpretable odds. A random forest is often more accurate but opaque. If the decision has to be explained, take one of the first two and use the forest as a comparison to see how much accuracy you give up.

5. Where does generative AI change the course's topics, and where does it not?

> [!success]- Answer
> Foundation models can be adapted with little data or used by prompting, language models can read logs and free text for outlier analysis, and users can query data in natural language. For prediction and outlier detection on tabular data, the classical methods stay the transparent and efficient baseline. The questions about data quality, roles and process stay the same.

---

[[/notes/lectures/datasciencebusinessdata/index|Back to Data Science for Business Data Index]]
