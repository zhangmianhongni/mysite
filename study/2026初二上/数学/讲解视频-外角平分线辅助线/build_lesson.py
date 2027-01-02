#!/usr/bin/env python3
"""生成《辅助线怎么想：外角平分线》讲稿 lesson.json。

坐标由 ∠ABC=36°、∠A=60°、∠C=84° 的三角形精确推导，
再解析求出旁心 P 与三个垂足 E、F、G，保证所有几何约束严格成立。
"""
import json
import math
from pathlib import Path

# ---------------- 精确几何坐标 ----------------
A = (0.0, 0.0)
C = (4.0, 0.0)
alpha, gamma = math.radians(60), math.radians(84)


def line_intersection(p1, d1, p2, d2):
    dx1, dy1 = d1
    dx2, dy2 = d2
    den = dx1 * (-dy2) - dy1 * (-dx2)
    t = ((p2[0] - p1[0]) * (-dy2) - (p2[1] - p1[1]) * (-dx2)) / den
    return (p1[0] + t * dx1, p1[1] + t * dy1)


B = line_intersection(A, (math.cos(alpha), math.sin(alpha)),
                      C, (math.cos(math.pi - gamma), math.sin(math.pi - gamma)))


def dist(p, q):
    return math.hypot(p[0] - q[0], p[1] - q[1])


a, b, c = dist(B, C), dist(C, A), dist(A, B)
P = ((-a * A[0] + b * B[0] + c * C[0]) / (-a + b + c),
     (-a * A[1] + b * B[1] + c * C[1]) / (-a + b + c))


def foot(p, u, v):
    dx, dy = v[0] - u[0], v[1] - u[1]
    t = ((p[0] - u[0]) * dx + (p[1] - u[1]) * dy) / (dx * dx + dy * dy)
    return (u[0] + t * dx, u[1] + t * dy)


E = foot(P, A, B)
F = foot(P, A, C)
G = foot(P, B, C)
D = (A[0] + 1.14 * (E[0] - A[0]), A[1] + 1.14 * (E[1] - A[1]))
H = (9.7, 0.0)

RAW = {'A': A, 'B': B, 'C': C, 'D': D, 'E': E, 'F': F, 'G': G, 'H': H, 'P': P}
PTS = {k: (round(v[0], 8), round(v[1], 8)) for k, v in RAW.items()}


def pt(pid, cue=None):
    d = {'id': pid, 'x': PTS[pid][0], 'y': PTS[pid][1]}
    if cue:
        d['lineId'] = cue
    return d


def seg(u, v, cue, color=None):
    d = {'a': u, 'b': v, 'lineId': cue}
    if color:
        d['color'] = color
    return d


def geometry(cue, *, aux=False, ap=False, feet=True, marks=None, highlights=None):
    """cue: dict 语义阶段 -> 本章台词 ID。base/bis 必填。"""
    c = cue
    points = [pt('A', c['base']), pt('B', c['base']), pt('C', c['base']),
              pt('D', c['base']), pt('H', c['base'])]
    segments = [
        seg('A', 'B', c['base']), seg('B', 'D', c['base']),
        seg('A', 'C', c['base']), seg('C', 'H', c['base']),
    ]
    if feet:
        points += [pt('P', c['bis']), pt('E', c['feet']), pt('F', c['feet'])]
        segments += [
            seg('B', 'P', c['bis'], 'blue'), seg('C', 'P', c['bis'], 'blue'),
            seg('B', 'E', c['feet']), seg('C', 'F', c['feet']),
            seg('P', 'E', c['feet'], 'green'), seg('P', 'F', c['feet'], 'green'),
        ]
    if aux:
        g = pt('G', c['aux'])
        g['label'] = 'G '  # 右上方有直角标记，标签略向左偏移
        points.append(g)
        segments += [
            seg('B', 'G', c['aux']), seg('G', 'C', c['aux']),
            seg('P', 'G', c['aux'], 'red'),
        ]
    else:
        segments.append(seg('B', 'C', c['base']))
    if ap:
        segments.append(seg('A', 'P', c['ap'], 'yellow'))

    constraints = [
        {'type': 'collinear', 'a': 'A', 'b': 'B', 'c': 'D'},
        {'type': 'collinear', 'a': 'A', 'b': 'C', 'c': 'H'},
    ]
    if feet:
        constraints += [
            {'type': 'collinear', 'a': 'B', 'b': 'E', 'c': 'D'},
            {'type': 'collinear', 'a': 'C', 'b': 'F', 'c': 'H'},
            {'type': 'perpendicular', 'a': 'P', 'b': 'E', 'c': 'B', 'd': 'A'},
            {'type': 'perpendicular', 'a': 'P', 'b': 'F', 'c': 'C', 'd': 'A'},
            {'type': 'equal_distance', 'a': 'P', 'b': 'E', 'c': 'P', 'd': 'F'},
        ]
    if aux:
        constraints += [
            {'type': 'collinear', 'a': 'B', 'b': 'G', 'c': 'C'},
            {'type': 'perpendicular', 'a': 'P', 'b': 'G', 'c': 'B', 'd': 'C'},
            {'type': 'equal_distance', 'a': 'P', 'b': 'E', 'c': 'P', 'd': 'G'},
        ]
    return {
        'points': points,
        'segments': segments,
        'circles': [],
        'constraints': constraints,
        'marks': marks or [],
        'highlights': highlights or [],
    }


right_feet = lambda cue: [
    {'type': 'rightAngle', 'a': 'B', 'v': 'E', 'b': 'P', 'lineId': cue, 'color': 'green'},
    {'type': 'rightAngle', 'a': 'C', 'v': 'F', 'b': 'P', 'lineId': cue, 'color': 'green'},
]
right_aux = lambda cue: [
    {'type': 'rightAngle', 'a': 'B', 'v': 'G', 'b': 'P', 'lineId': cue, 'color': 'red'},
]
equal_chain = lambda cue: [
    {'type': 'equal', 'a': 'P', 'b': 'E', 'lineId': cue, 'color': 'yellow', 'count': 2},
    {'type': 'equal', 'a': 'P', 'b': 'G', 'lineId': cue, 'color': 'yellow', 'count': 2},
    {'type': 'equal', 'a': 'P', 'b': 'F', 'lineId': cue, 'color': 'yellow', 'count': 2},
]

chapters = []

# 1. hook
chapters.append({
    'id': 'hook',
    'name': '先想方向，再画辅助线',
    'lines': [
        {'id': 'q1', 'text': '题目要证 PE = PF，可图中只给了两条垂线：一条靠 BP，一条靠 CP，看起来谁也不挨谁。'},
        {'id': 'q2', 'text': '辅助线到底该补在哪？解题方向又怎么定？今天把这两件事一次讲透。'},
    ],
    'steps': [],
})

# 2. setup
chapters.append({
    'id': 'setup',
    'name': '先找定理缺什么',
    'lines': [
        {'id': 's_base', 'text': '先把图读清楚：**A、B、D 共线**，**A、C、H 共线**；BP 平分外角 ∠CBD，CP 平分外角 ∠BCH。'},
        {'id': 's_bis', 'text': '两条角平分线交于 P，又给出 PE ⟂ AD、PF ⟂ AC。这就是题目的全部已知。'},
        {'id': 's_rule', 'text': '目标 PE = PF 是两条**垂线段**相等。看到「角平分线配垂线段」，就想到：**角平分线上的点，到角两边距离相等**。'},
        {'id': 's_gap', 'text': '检验一下：PE 管 BP 的一边 BD，PF 管 CP 的一边 CH；可两条角平分线都挨着的 **BC**，偏偏没画垂线。'},
        {'id': 's_dir', 'text': '所以方向不是乱猜：缺的是「P 到 BC 的距离」，把它补上，两条角平分线就能各配齐一对距离。'},
    ],
    'steps': [
        {'lineId': 's_base', 'text': 'BP 平分 ∠CBD，CP 平分 ∠BCH'},
        {'lineId': 's_bis', 'text': 'PE ⟂ AD，PF ⟂ AC'},
        {'lineId': 's_rule', 'text': '定理：角平分线上的点到角两边距离相等'},
        {'lineId': 's_gap', 'text': '缺口：P 到 BC 的距离还没画'},
        {'lineId': 's_dir', 'text': '方向：补上 P 到 BC 的垂线'},
    ],
    'geometry': geometry(
        {'base': 's_base', 'bis': 's_bis', 'feet': 's_bis'},
        marks=right_feet('s_bis'),
        highlights=[
            {'type': 'segment', 'a': 'P', 'b': 'E', 'lineId': 's_rule', 'color': 'green'},
            {'type': 'segment', 'a': 'P', 'b': 'F', 'lineId': 's_rule', 'color': 'green'},
            {'type': 'segment', 'a': 'B', 'b': 'C', 'lineId': 's_gap', 'color': 'red'},
        ],
    ),
})

# 3. direction (辅助线)
chapters.append({
    'id': 'direction',
    'name': '辅助线：补一座桥',
    'lines': [
        {'id': 'd_recap', 'text': '回到刚才的缺口：P 到 BC 还没有垂线，两条角平分线没法接起来。'},
        {'id': 'd_bridge', 'text': '**过 P 作 PG ⟂ BC，垂足为 G**。这一条，就是整道题唯一的辅助线。'},
        {'id': 'd_why', 'text': '为什么偏偏是 BC？BP 的两边是 **BD 和 BC**，CP 的两边是 **CB 和 CH**，BC 是公共边。'},
        {'id': 'd_chain', 'text': '补完以后，P 到三条直线的距离全齐了：PE ⟂ AD，PG ⟂ BC，PF ⟂ AC。'},
        {'id': 'd_eq', 'text': '于是 PE = PG，PG = PF，中间这条 PG 就是把两端连起来的**桥**，所以 PE = PF。'},
    ],
    'steps': [
        {'lineId': 'd_recap', 'text': '缺口：P 到 BC 无垂线'},
        {'lineId': 'd_bridge', 'latex': 'PG \\perp BC \\quad (G \\in BC)'},
        {'lineId': 'd_why', 'text': 'BP 两边：BD、BC ｜ CP 两边：CB、CH'},
        {'lineId': 'd_chain', 'text': '三条垂线段：PE、PG、PF'},
        {'lineId': 'd_eq', 'latex': 'PE=PG=PF \\;\\Rightarrow\\; PE=PF'},
    ],
    'geometry': geometry(
        {'base': 'd_recap', 'bis': 'd_recap', 'feet': 'd_recap', 'aux': 'd_bridge'},
        aux=True,
        marks=right_feet('d_recap') + right_aux('d_bridge') + equal_chain('d_eq'),
        highlights=[
            {'type': 'segment', 'a': 'P', 'b': 'G', 'lineId': 'd_bridge', 'color': 'red'},
            {'type': 'segment', 'a': 'B', 'b': 'G', 'lineId': 'd_why', 'color': 'blue'},
            {'type': 'segment', 'a': 'G', 'b': 'C', 'lineId': 'd_why', 'color': 'blue'},
            {'type': 'segment', 'a': 'P', 'b': 'E', 'lineId': 'd_eq', 'color': 'yellow'},
            {'type': 'segment', 'a': 'P', 'b': 'G', 'lineId': 'd_eq', 'color': 'yellow'},
            {'type': 'segment', 'a': 'P', 'b': 'F', 'lineId': 'd_eq', 'color': 'yellow'},
        ],
    ),
})

# 4. proof1
chapters.append({
    'id': 'proof1',
    'name': '把桥写成规范证明',
    'lines': [
        {'id': 'p_b', 'text': '先看左边：∠PEB = ∠PGB = 90°，BP 平分 ∠CBD，所以 **∠EBP = ∠GBP**。'},
        {'id': 'p_cong1', 'text': '再加公共斜边 **PB = PB**，角角边可得 **△PBE ≌ △PBG**，于是 PE = PG。'},
        {'id': 'p_c', 'text': '右边同理：∠PGC = ∠PFC = 90°，∠GCP = ∠FCP，公共斜边 PC，得 **△PGC ≌ △PFC**。'},
        {'id': 'p_end', 'text': '所以 PE = PG = PF，**PE = PF** 得证。写证明时先交代「作 PG ⟂ BC」，再证两次全等。'},
    ],
    'steps': [
        {'lineId': 'p_b', 'latex': '\\angle PEB=\\angle PGB=90^\\circ,\\;\\angle EBP=\\angle GBP'},
        {'lineId': 'p_cong1', 'latex': '\\triangle PBE\\cong\\triangle PBG\\;\\Rightarrow\\; PE=PG'},
        {'lineId': 'p_c', 'latex': '\\triangle PGC\\cong\\triangle PFC\\;\\Rightarrow\\; PG=PF'},
        {'lineId': 'p_end', 'latex': 'PE=PG=PF\\;\\Rightarrow\\; PE=PF'},
    ],
    'geometry': geometry(
        {'base': 'p_b', 'bis': 'p_b', 'feet': 'p_b', 'aux': 'p_b'},
        aux=True,
        marks=right_feet('p_b') + right_aux('p_b') + equal_chain('p_end') + [
            {'type': 'angle', 'a': 'E', 'v': 'B', 'b': 'P', 'lineId': 'p_b', 'color': 'blue'},
            {'type': 'angle', 'a': 'G', 'v': 'B', 'b': 'P', 'lineId': 'p_b', 'color': 'blue'},
            {'type': 'angle', 'a': 'G', 'v': 'C', 'b': 'P', 'lineId': 'p_c', 'color': 'blue'},
            {'type': 'angle', 'a': 'F', 'v': 'C', 'b': 'P', 'lineId': 'p_c', 'color': 'blue'},
        ],
        highlights=[
            {'type': 'triangle', 'a': 'P', 'b': 'E', 'c': 'B', 'lineId': 'p_cong1', 'color': 'blue'},
            {'type': 'triangle', 'a': 'P', 'b': 'G', 'c': 'B', 'lineId': 'p_cong1', 'color': 'green'},
            {'type': 'triangle', 'a': 'P', 'b': 'G', 'c': 'C', 'lineId': 'p_c', 'color': 'blue'},
            {'type': 'triangle', 'a': 'P', 'b': 'F', 'c': 'C', 'lineId': 'p_c', 'color': 'green'},
            {'type': 'segment', 'a': 'P', 'b': 'E', 'lineId': 'p_end', 'color': 'yellow'},
            {'type': 'segment', 'a': 'P', 'b': 'G', 'lineId': 'p_end', 'color': 'yellow'},
            {'type': 'segment', 'a': 'P', 'b': 'F', 'lineId': 'p_end', 'color': 'yellow'},
        ],
    ),
})

# 5. route (方法流程)
chapters.append({
    'id': 'route',
    'name': '解题方向怎么定',
    'lines': [
        {'id': 'r_goal', 'text': '把这套思路提炼一下，以后遇到同类题，方向就能自己找出来。'},
        {'id': 'r_theorem', 'text': '第一步看**目标**：垂线段相等，就配角平分线；再检查哪条边**没配到垂线**。'},
        {'id': 'r_aux', 'text': '第二步**补这条缺口**作辅助线，用一个「中间量」把两段距离接起来。'},
        {'id': 'r_reverse', 'text': '第三步**倒过来用**：刚证出的 PE = PF，正好用来确定第(2)问里 AP 的身份。'},
    ],
    'steps': [
        {'lineId': 'r_theorem', 'text': '① 看目标 → 配定理 → 找缺口'},
        {'lineId': 'r_aux', 'text': '② 补到公共边的垂线 → 中间量传递'},
        {'lineId': 'r_reverse', 'text': '③ 正用性质证相等，逆用性质定平分线'},
    ],
    'diagram': {
        'nodes': [
            {'id': 'n1', 'label': '目标：两条垂线段相等', 'lineId': 'r_goal'},
            {'id': 'n2', 'label': '配对：角平分线 + 距离', 'lineId': 'r_theorem'},
            {'id': 'n3', 'label': '找缺口：缺到 BC 的垂线', 'lineId': 'r_theorem'},
            {'id': 'n4', 'label': '补辅助线 PG ⟂ BC', 'lineId': 'r_aux'},
            {'id': 'n5', 'label': '传递 PE = PG = PF', 'lineId': 'r_aux'},
            {'id': 'n6', 'label': '逆用：AP 是角平分线', 'lineId': 'r_reverse'},
        ],
        'edges': [
            {'from': 'n1', 'to': 'n2'}, {'from': 'n2', 'to': 'n3'},
            {'from': 'n3', 'to': 'n4'}, {'from': 'n4', 'to': 'n5'},
            {'from': 'n5', 'to': 'n6'},
        ],
    },
})

# 6. direction2
chapters.append({
    'id': 'direction2',
    'name': '第(2)问：AP 是什么线',
    'lines': [
        {'id': 'a_reverse', 'text': '连 AP 前先定它的身份。把第(1)问倒过来读：**到角两边距离相等的点，在角的平分线上**。'},
        {'id': 'a_ap', 'text': '因为 PE ⟂ AD、PF ⟂ AC 且 PE = PF，而 **P 在 ∠A 内部**，所以 AP 平分 ∠A。'},
        {'id': 'a_pa', 'text': '记 ∠A = α、∠B = β、∠C = γ。由 AP 平分 ∠A，得 **∠PAC = α/2**。'},
        {'id': 'a_pch', 'text': '看 C 点：外角 ∠BCH = 180° − γ，CP 平分它，所以 **∠PCH = 90° − γ/2**。'},
        {'id': 'a_acp', 'text': 'CA 与 CH 是反向射线，所以 **∠ACP = 180° − ∠PCH = 90° + γ/2**。'},
    ],
    'steps': [
        {'lineId': 'a_reverse', 'latex': 'PE=PF \\;\\Rightarrow\\; P \\text{ 在 } \\angle A \\text{ 的平分线上}'},
        {'lineId': 'a_ap', 'text': '连接 AP，AP 平分 ∠A'},
        {'lineId': 'a_pa', 'latex': '\\angle PAC=\\frac{\\alpha}{2}'},
        {'lineId': 'a_pch', 'latex': '\\angle PCH=\\frac{180^\\circ-\\gamma}{2}=90^\\circ-\\frac{\\gamma}{2}'},
        {'lineId': 'a_acp', 'latex': '\\angle ACP=180^\\circ-\\angle PCH=90^\\circ+\\frac{\\gamma}{2}'},
    ],
    'geometry': geometry(
        {'base': 'a_reverse', 'bis': 'a_reverse', 'feet': 'a_reverse',
         'aux': 'a_reverse', 'ap': 'a_ap'},
        aux=True, ap=True,
        marks=right_feet('a_reverse') + right_aux('a_reverse') + equal_chain('a_ap') + [
            {'type': 'angle', 'a': 'C', 'v': 'A', 'b': 'P', 'lineId': 'a_pa', 'label': 'α/2', 'color': 'yellow'},
            {'type': 'angle', 'a': 'P', 'v': 'C', 'b': 'F', 'lineId': 'a_pch', 'label': '90°−γ/2', 'color': 'blue'},
            {'type': 'angle', 'a': 'A', 'v': 'C', 'b': 'P', 'lineId': 'a_acp', 'label': '90°+γ/2', 'color': 'red'},
        ],
        highlights=[
            {'type': 'segment', 'a': 'A', 'b': 'P', 'lineId': 'a_ap', 'color': 'yellow'},
        ],
    ),
})

# 7. ending
chapters.append({
    'id': 'ending',
    'name': '收尾：角度只剩 ∠B',
    'lines': [
        {'id': 'e_sum', 'text': '在 △APC 中用内角和：**∠APC = 180° − α/2 − (90° + γ/2) = 90° − (α + γ)/2**。'},
        {'id': 'e_beta', 'text': '而 α + β + γ = 180°，所以 α + γ = 180° − β，代进去恰好只剩 **∠APC = β/2**。'},
        {'id': 'e_ans', 'text': '题目给 ∠ABC = 36°，所以 **∠APC = 18°**。'},
        {'id': 'e_take', 'text': '记住两句话：辅助线**补定理的缺口**，方向**跟着定理走**——正用证相等，逆用定平分线。'},
    ],
    'steps': [
        {'lineId': 'e_sum', 'latex': '\\angle APC=180^\\circ-\\frac{\\alpha}{2}-\\left(90^\\circ+\\frac{\\gamma}{2}\\right)'},
        {'lineId': 'e_beta', 'latex': '=90^\\circ-\\frac{\\alpha+\\gamma}{2}=\\frac{\\beta}{2}'},
        {'lineId': 'e_ans', 'latex': '\\angle ABC=36^\\circ \\;\\Rightarrow\\; \\boxed{\\angle APC=18^\\circ}'},
        {'lineId': 'e_take', 'text': '补定理的缺口 · 正用证相等，逆用定平分线'},
    ],
    'geometry': geometry(
        {'base': 'e_sum', 'bis': 'e_sum', 'feet': 'e_sum', 'aux': 'e_sum', 'ap': 'e_sum'},
        aux=True, ap=True,
        marks=right_feet('e_sum') + right_aux('e_sum') + equal_chain('e_ans') + [
            {'type': 'angle', 'a': 'A', 'v': 'P', 'b': 'C', 'lineId': 'e_ans', 'label': '18°', 'color': 'yellow'},
        ],
        highlights=[
            {'type': 'triangle', 'a': 'A', 'b': 'P', 'c': 'C', 'lineId': 'e_sum', 'color': 'blue'},
            {'type': 'segment', 'a': 'P', 'b': 'A', 'lineId': 'e_ans', 'color': 'yellow'},
            {'type': 'segment', 'a': 'P', 'b': 'C', 'lineId': 'e_ans', 'color': 'yellow'},
        ],
    ),
})

lesson = {
    'title': '辅助线怎么想：给角平分线搭座桥',
    'source': '八年级数学 · 三角形外角平分线',
    'chapters': chapters,
}
out = Path(__file__).with_name('lesson.json')
out.write_text(json.dumps(lesson, ensure_ascii=False, indent=2), encoding='utf-8')
print('wrote', out)
