---
id: lines-planes-3d
title: "Lines and planes in space (Draft)"
subtitle: "How can we predict where a sensor ray hits a flat panel?"
tag: "Week 15 · Post-Midterm · Draft"
level: Intermediate
estimatedTime: "18 min read + graph & 4 practice problems"
interactiveLab:
  defaultMode: 2d
  has3D: false
overview:
  - "Hook: How can we predict where a sensor ray hits a flat panel?"
  - "Study flow: Question → real graph → intuition → conditions → formula → takeaway → worked example → 4 collapsible practice problems."
  - "Course scope: 040283112 Engineering Mathematics II (2/2569), Post-Midterm (Week 15). Separate from Mathematics I."
equations:
  - name: "3D Line–Plane Intersection"
    latex: '\mathbf{X} = \mathbf{P} + t\mathbf{d}, \qquad \mathbf{n}\cdot(\mathbf{X} - \mathbf{Q}) = 0, \qquad t = \frac{\mathbf{n}\cdot(\mathbf{Q} - \mathbf{P})}{\mathbf{n}\cdot\mathbf{d}}'
    summary: "Substitutes the parametric ray into the plane equation and solves directly for scalar parameter t."
    conditions:
      - "Requires n · d ≠ 0 (if 0, line is parallel to or lies inside the plane)"
    variables:
      - symbol: '\mathbf{P}, \mathbf{d}'
        name: "Anchor point & direction"
        unit: '\text{vector}'
        description: "Line starts at P and steps by d per unit t."
        connections: "Positive t lies forward along the ray."
      - symbol: '\mathbf{n}, \mathbf{Q}'
        name: "Plane normal & point"
        unit: '\text{vector}'
        description: "Defines all points X perpendicular to n from Q."
        connections: "Dot product n·d checks intersection angle."
keyConcepts:
  - title: "Practice 1"
    content: "Find a direction from (1,2,3) to (4,2,1)."
    solution: "Subtract the start from the end to get (3,0,−2)."
  - title: "Practice 2"
    content: "Find the plane through (1,0,2) normal to (2,−1,1)."
    solution: "Expand 2(x−1)−y+(z−2) = 0 to obtain 2x−y+z = 4."
  - title: "Practice 3"
    content: "Find the distance from the origin to 2x−y+2z = 6."
    solution: "The normal length is 3. The absolute residual is 6, so the distance is 2."
  - title: "Practice 4"
    content: "Does the example ray reach z = −1?"
    solution: "Solving 1+2t = −1 gives t = −1. The full line intersects behind the source, outside the ray."
---

> [!NOTE]
> **Draft · 040283112 Engineering Mathematics II** (Post-Midterm (08–15), Week 15). This subject is separate from Mathematics I. Start from the question and graph above, read the reasoning before formulas, and open each practice solution only when ready.

## 1. Opening Question

> How can we predict where a sensor ray hits a flat panel?

## 2. Intuition & Concepts

1. A line starts with a known point P and a nonzero direction d. Vary a single parameter t to move along it. A forward ray adds the restriction t ≥ 0.
2. A plane needs a point Q and a nonzero normal n. Every displacement from Q to a point on the plane is perpendicular to n, so their dot product vanishes.
3. Substitute the moving point into the plane equation. Solving for t gives the contact parameter. For unit d, |t| equals distance traveled.

## 3. Graph Guide

Inspect **Graph 15** in the visual panel above:

- The ray rises 2 units for each horizontal unit and intersects z = 5 at t = 2.

## 4. Principles & Conditions

- If n·d = 0 the line is parallel to the plane or lies in it. Test the starting point to distinguish these cases before dividing.
- For ax+by+cz = k the normal is (a,b,c). The distance from P to the plane is |n·P−k|/‖n‖. For two planes use the acute angle between normal directions.

## 5. Key Formula

```text
X = P + t d      •      n·(X−Q) = 0      •      t = n·(Q−P)/(n·d)     (n·d ≠ 0)
```

## 6. Answer to the Opening Question (Takeaway)

> [!TIP]
> Follow the ray until its coordinates satisfy the plane equation. A negative value of t means the intersection is behind the source. Check the sign before accepting a sensor hit.

## 7. Worked Example

**Example:** A ray starts at (0,1,1) in direction (1,0,2). Find its hit point on z = 5 and the travel distance.

1. Read the components as x = t, y = 1 and z = 1+2t. The y coordinate stays fixed.
2. Set 1+2t = 5 to obtain t = 2. It is positive, so the forward ray hits (2,1,5).
3. The displacement is (2,0,4). Its length is √20 = 2√5, greater than the perpendicular distance 4.

## 8. Practice Problems

Try all **4 practice problems** in **Core Concepts & Worked Examples** below. Each card keeps its **Worked solution** collapsed until you click to open it.

## Further Reading

- [OpenStax Calculus 3](https://drive.google.com/file/d/17qksTC2n8jkPwpwabWDa2tKt1iW2XHwX/view)
- [Course Syllabus · 040283112](https://drive.google.com/file/d/1bTzEoDgSD4XxnyyGMinoJlm_y5f2cPsy/view)
