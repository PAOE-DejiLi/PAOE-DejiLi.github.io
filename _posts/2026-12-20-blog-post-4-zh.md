---
lang: zh
alt_url: /posts/2026/12/Introduction-4/
title: '光子晶体仿真教程1：使用开源工具 MEEP（MPB）仿真光子晶体和光子晶体缺陷波导'
excerpt: ""
date: 2026-12-20
permalink: /zh/posts/2026/12/Introduction-4/
redirect_from:
  - /zh/posts/2024/05/Introduction-4/

header:
  overlay_image: https://paoe-dejili.github.io/assets/images/Blog_images2.jpg
  caption: "图片来源：[**Unsplash 的 NASA 摄影作品**](https://unsplash.com/ja/%E5%86%99%E7%9C%9F/Q1p7bh3SHj8)"   
tags:
  - Simulation 
  - Tutorial 
  - Photonic crystal 

layout: single 
author_profile: false 
read_time: false 
comments: true 
share: true 
related: false 
classes: wide 

sidebar:
  - title: "MEEP"
    image: MEEP.png
    image_alt: "MEEP 图片"
toc: true
---

# 1. 前言

*本文最初发表于知乎：[光子晶体仿真教程1：使用开源工具 MEEP（MPB）仿真光子晶体和光子晶体缺陷波导](https://zhuanlan.zhihu.com/p/2058569502674130030)。*

（2026/07/09）博士终于快毕业了，也终于有了一点时间写些文章，总结一下这些年做仿真的经验。由于实验室条件有限，我的研究工作中仿真占了很大一部分。我的研究与慢光有关，所以接触比较多的是光子晶体（Photonic Crystal, PhC）和光子晶体波导（Photonic Crystal Waveguide, PCW）。平时主要使用 COMSOL Multiphysics 的 Wave Optics Module 。但许可证挺贵的，一直用实验室的工作站仿真。

早期时候，我尝试过使用 Meep/MPB 这类开源工具。感觉在光子晶体和波导模式分析方向挺好的，尤其适合进行能带结构、光场分布和群折射率等计算。不过，对于 PhC 和 PCW，特别是基于三角晶格或非正交晶格基矢的结构，网上能够找到的方法介绍不算多。因此，我想结合自己的研究经验，针对这类结构的仿真流程做一些整理和分享。希望能给之后需要做 PhC 和 PCW 仿真的同学提供一些参考。

**软件安装：** 请参考文章：[Meep教程（1）：开源FDTD软件MEEP在Windows和Ubuntu的安装](https://zhuanlan.zhihu.com/p/162148062)，介绍得特别全。MPB 是专门用来计算周期结构能带的工具，包含在 MEEP 里。

**结构参考：** 非常经典的二维光子晶体波导设计

Shousaku Kubo, Daisuke Mori, and Toshihiko Baba, "Low-group-velocity and low-dispersion slow light in photonic crystal waveguides," Opt. Lett. 32, 2981-2983 (2007)

[https://opg.optica.org/ol/fulltext.cfm?uri=ol-32-20-2981](https://opg.optica.org/ol/fulltext.cfm?uri=ol-32-20-2981)

**仿真代码：** 放在我的 GitHub 里了：[https://github.com/WilliamLeeDJ/MEEP-MPB_Examples](https://github.com/WilliamLeeDJ/MEEP-MPB_Examples)

**说明：** python 我不是专家，我重点放在了怎么使用 python 去解决我的问题，所以代码上可能有不妥的地方，但是肯定能跑的通。

***

# 2. 仿真流程介绍，光子晶体部分

## 2.1 相关参数设置

相关的包（meep安装完可能会缺少部分包，缺什么包网上很多安装方法，我就不介绍了）

```python
import math
import meep as mp
from meep import mpb
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
```

光子晶体和晶格相关参数

```python
a = 1                                   # Lattice constant          [um]
r = 0.667*a/2                           # Hole radius               [um]

#lattice vector parameter (PhC)

b1_x_PhC = a
b1_y_PhC = 0
b2_x_PhC = a/2
b2_y_PhC = b2_x_PhC*math.sqrt(3)

X0 = 0      #hole position x
Y0 = 0      #hole position y
```

这里a是归一化的lattice constant, r是气孔的半径。b1和b2是晶格矢量在直角坐标系下的对应的(x,y)，其实严格讲最好用a1和a2来表示，我这里教程省事了。X0和Y0是气孔的位置。

晶格参考下面这个图：

![三角晶格与倒格子示意图](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/01-lattice.png)

## 2.2 材料设置和结构设置

```python
Refractive_index = 2.9
eps = Refractive_index**2 #background material properties (Silicon)
default_material = mp.Medium(epsilon=eps)

geometry_lattice = mp.Lattice(size=mp.Vector3(1,1),
                            basis1=mp.Vector3(b1_x_PhC,b1_y_PhC),
                            basis2=mp.Vector3(b2_x_PhC,b2_y_PhC),)

geometry = [
    mp.Cylinder(
        r,
        center=mp.Vector3(X0,Y0),
        material=mp.air,
    ),
]
```

Silicon折射率这里使用的是有效折射率，因为是二维的仿真，需要设置相关的折射率来体现材料的厚度，使用的是参考论文里的2.9。关于使用厚度来计算有效折射率，可以参考两本书《Photonics: Optical Electronics in Modern Communications》和经典硅光参考书《Silicon Photonics Design: From Devices to Systems》都有介绍。

mp.Lattice用来设置晶格向量，包含尺寸和lattice vector，尺寸这里我的a归一化到1，所以这里我直接写1，因为我是二维的仿真所以，只添加x，y相关参数。

背景材料设置为silicon，然后geometry里只设置一个hole材料是air。

## 2.3 仿真参数设置

```python
k_points = [mp.Vector3(0,0,0),          # Gamma
            mp.Vector3(0,0.5,0),        # M
            mp.Vector3(-1/3,1/3,0),     # K
            mp.Vector3(0,0,0)]          # Gamma

k_interp = 20; # 对k波矢进行插值

k_points = mp.interpolate(k_interp, k_points)

resolution = 100
num_bands = 3

ms = mpb.ModeSolver(num_bands=num_bands,
                    k_points=k_points,
                    geometry=geometry,
                    geometry_lattice=geometry_lattice,
                    default_material=default_material,
                    resolution=resolution)
```

k_points代表的是第一布里渊区的高对称点的坐标，基向量是reciprocal lattice vector（倒格子基矢），也就是晶格图里的b1和b2，使用这两个基向量表示这些关键点的坐标。注意，不同的lattice vector可能会改变reciprocal lattice vector，这里的坐标要根据自己的晶格来设置。

k_interp表示每个高对称点之间我插入多少个值。我这里的设置就是求解本征值的路径是：

Gamma --> M --> K -->Gamma，每个点之间我插入20个点。

resolution 分辨率，可以理解为mesh设置，每归一化长度内画多少网格。

num_bands 计算能带数量，我这里计算了3个。

最后一个设置很好明白我就不多说了。

## 2.4 开始仿真

```python
ms.run_te()
```

在硅基慢光光子晶体波导中，我们关注的最多的是TE模式，因此这里我求解的是TE模式。

## 2.5 处理数据

```python
te_freqs = ms.all_freqs
te_gaps = ms.gap_list

material_settings = ms.output_mu

eps = ms.get_epsilon() # 得到折射率分布
md = mpb.MPBData(rectify=True, resolution=100, periods=4)
converted_eps = md.convert(eps)

plt.figure()
plt.imshow(converted_eps)

numk,tmp=np.shape(te_freqs)
klist=range(numk)

fig,ax=plt.subplots()
x = range(len(te_freqs))

for l in range(num_bands):
    plt.plot(te_freqs[:,l],'r-')

plt.xlim([0,63])
plt.ylabel('$\omega a/2\pi c$')

points_in_between = (len(te_freqs) - 4) / 3
tick_locs = [i*points_in_between+i for i in range(4)]
tick_labs = ['Γ', 'M', 'K', 'Γ']
ax.set_xticks(tick_locs)
ax.set_xticklabels(tick_labs, size=16)
eps = ms.get_epsilon()
```

每次仿真都要有确认折射率分布的习惯，通过检查折射率分布，可以确定仿真的结构设置对不对，否侧错的都不知道怎么错的。

放了4个周期检查：

![四个周期的折射率分布检查](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/02-permittivity-phc.png)

`te_freqs = ms.all_freqs` 获取了计算得到的本征值，然后用了一个循环画出来能带图：

![光子晶体的 TE 能带结构](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/03-phc-bands.png)

通过这样一个流程，最常见的硅基光子晶体的能带就算完了，需要额外作图例如originlab啥的工具，可以自己导出数据来作图。

# 3. 仿真流程介绍，光子晶体缺陷波导部分

一句话简单讲：光子晶体波导，PCW，也是周期结构，是沿着光传播方向的一维周期结构，周期也是a，lattice constant。因此光子晶体波导的能带仿真都是基于这个基本概念的。这里的元胞是超胞（supercell）。

下面的仿真代码我简单讲，有上面的光子晶体的理解我相信理解下面的代码问题不大：

## 3.1 波导参数设置和geometry设置

```python
supercell_y = a*math.sqrt(3)*8         # supercell in y direction  [um]
supercell_x = a                         # supercell in x direction  [um]

dx = a*0.5
dy = a*math.sqrt(3)
#lattice vector parameter (PCW)

b1_x_PCW = supercell_x        # [um]
b1_y_PCW = 0
b2_x_PCW = 0
b2_y_PCW = supercell_y        # [um]

#设计参数
W1 = (a*math.sqrt(3))

Y_layer_number = int(np.round((supercell_y/dy)/2))

# triangular lattice with vertical supercell:
geometry_lattice_PCW = mp.Lattice(
    size=mp.Vector3(supercell_x, supercell_y),
    basis1=mp.Vector3(b1_x_PCW, b1_y_PCW),
    basis2=mp.Vector3(b2_x_PCW, b2_y_PCW),
)

geometry_PCW = []

geometry_slab = [mp.Block(size=mp.Vector3(supercell_x, supercell_y), center=mp.Vector3(),material=default_material),]

geometry_PCW = geometry_PCW + geometry_slab



print(Y_layer_number)

for i in range(Y_layer_number):
    x_A_up = -dx
    y_A_up = (W1/2)+(dy*i)
    x_B_up = 0
    y_B_up = (W1/2)+(dy*i)+(dy*0.5)
    x_C_up = dx
    y_C_up = (W1/2)+(dy*i)

    geometry_A = [mp.Cylinder(radius=r, center=mp.Vector3(x_A_up,y_A_up), material=mp.air)]
    geometry_B = [mp.Cylinder(radius=r, center=mp.Vector3(x_B_up,y_B_up), material=mp.air)]
    geometry_C = [mp.Cylinder(radius=r, center=mp.Vector3(x_C_up,y_C_up), material=mp.air)]

    Geo_PCW = geometry_A+geometry_B+geometry_C

    geometry_PCW = geometry_PCW+Geo_PCW

for i in range(Y_layer_number):
    x_A_down = -dx
    y_A_down = -(W1/2)-(dy*i)
    x_B_down = 0
    y_B_down = -(W1/2)-(dy*i)-(dy*0.5)
    x_C_down = -dx
    y_C_down = -(W1/2)-(dy*i)
    geometry_A = [mp.Cylinder(radius=r, center=mp.Vector3(x_A_down,y_A_down), material=mp.air)]
    geometry_B = [mp.Cylinder(radius=r, center=mp.Vector3(x_B_down,y_B_down), material=mp.air)]
    geometry_C = [mp.Cylinder(radius=r, center=mp.Vector3(x_C_down,y_C_down), material=mp.air)]

    Geo_PCW = geometry_A+geometry_B+geometry_C

    geometry_PCW = geometry_PCW+Geo_PCW
```

supercell_y，supercell_x 是super cell的尺寸设置。

dx dy是根据我的习惯搞的。我习惯放一个孔，然后设置xy上的偏移量。

W1是缺陷波导的缺陷宽度

Y_layer_number缺陷一侧放多少个周期的孔。

geometry_lattice_PCW 这里相对关键，因为PCW仿真的周期设置和PhC不一样，所以这里的size和基向量都不一样，需要注意，类似下图：

![光子晶体波导超胞与晶格设置示意图](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/04-pcw-supercell.png)

我使用了两个循环来放置缺陷上和缺陷下的孔。关于supercell我就不放图了，关键字，photonic crystal waveguide supercell，网上有很多结构例子很好理解。

## 3.2 仿真设置和开始仿真

```python
k_points_PCW = [mp.Vector3(0,0),mp.Vector3(0.5,0)]
k_interp_PCW = 10 # 对k波矢进行插值

k_points_PCW = mp.interpolate(k_interp_PCW, k_points_PCW)

resolution_PCW = 10

num_bands_PCW = 40

ms = mpb.ModeSolver(
    geometry_lattice=geometry_lattice_PCW,
    default_material=mp.air,
    geometry=geometry_PCW,
    resolution=resolution_PCW,
    num_bands=num_bands_PCW,
    k_points=k_points_PCW,
)
ms.run_zeven()
```

k_points_PCW 因为是周期是1维的，沿着传播方向的，这里设置高对称点的坐标。

插值和分辨率我不多介绍。关于分辨率，为了快速仿真我使用10为例。我计算了40组能带

与PhC的仿真差不多，我关心最多的是TE模式，所以我计算zeven

## 3.3 数据处理

```python
Material=ms.get_epsilon()
Export_Material = Material[:,:]

data = pd.DataFrame(Export_Material)
data.to_csv('Material_xy.csv')

Material = pd.read_csv('Material_xy.csv')

plt.figure(figsize = (100,20))
# plt.imshow(Field,vmin=-7,vmax=7,cmap='hot')
plt.imshow(Material,vmin=1,vmax=15)

plt.colorbar()
```

首先要检查材料分布确定仿真对不对。

![光子晶体波导超胞的折射率分布](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/05-permittivity-pcw.png)

分析计算的能带：

```python
te_freqs = ms.all_freqs

numk,tmp=np.shape(te_freqs)

print("numk = ",numk)
print("tmp = ",tmp)

k_axis = np.linspace(0,0.5,numk)

for l in range(tmp):
    plt.scatter(k_axis,te_freqs[:,l])
plt.ylabel('$\omega a/2\pi c$')
plt.xlabel('$Wavevector: k$')
```

![W1 光子晶体波导的能带结构](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/06-pcw-bands.png)

这里就能观察到guided mode和slab mode了，而且可以得到两个guided mode，这个结果和典型慢光光子晶体波导的能带（PCW in a triangular lattice）是一致的。

因为我的仿真的插值不多，仅做仿真介绍只用，有兴趣的可以自行增加插值数量让曲线平滑。并且可以增加分辨率来提高计算的准确性。

## 3.4 场分布结果

既然是波导，那么光一定是被“导”在波导里的或者说是束缚在波导里的（confined）。仅从这个图里是看不出来是不是“导”的，因此需要检查场分布来确定。MPB的计算结果中，每一个点的场分布都保存在其数据中了，可以通过：fields = ms.get_efield 得到电场分布

但是在我的例子里，我计算了很多很多的点，每个点的场分布都不一样。找到guided mode的点很容易，但是在计算得到的数据结构中，到底是第多少个点（N）很难确定，可能是300，275？某个数字。因此我推荐再算一次，计算特定的wave vector下的本征值。

```python
k_points_PCW_single_point = [mp.Vector3(0.42,0)]

ms = mpb.ModeSolver(
    geometry_lattice=geometry_lattice_PCW,
    default_material=mp.air,
    geometry=geometry_PCW,
    resolution=100,
    num_bands=num_bands_PCW,
    k_points=k_points_PCW_single_point,
)

ms.run_zeven()

te_freqs = ms.all_freqs

numk,tmp=np.shape(te_freqs)

print("numk = ",numk)
print("tmp = ",tmp)

k_axis = np.linspace(0,0.5,numk)

for l in range(tmp):
    plt.scatter(k_axis,te_freqs[:,l])
plt.ylabel('$\omega a/2\pi c$')
plt.xlabel('$Wavevector: k$')
```

例如 k = 0.42，这样的结果是一列点，这样的话，找想要的点就很容易了。我这里是第17个点

![单个 k 点的本征值计算结果](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/07-pcw-single-k.png)

```python
fields = ms.get_efield(17)

Ex = fields[:, :, 0, 0]
Ey = fields[:, :, 0, 1]
Ez = fields[:, :, 0, 2]

normE = np.sqrt(np.abs(Ex)**2 + np.abs(Ey)**2 + np.abs(Ez)**2)

plt.figure(figsize=(4, 10))
plt.imshow(normE.T, origin="lower", cmap="hot")
plt.colorbar(label="normE")
plt.xlabel("x index")
plt.ylabel("y index")
plt.title("Electric field norm |E|")
plt.show()
```

这里计算的场分布和comsol中默认的场分布（normE）一样：

![光子晶体波导中导模的电场模分布](https://paoe-dejili.github.io/assets/images/photonic-crystal-simulation-1/08-pcw-field.png)

这里得到的结果确定光是被“导”在波导中的，因此可以确定这是一个波导。这个场分布和comsol得到的以及很多典型论文中提到的场分布是一致的。

# 总结

这个文章我的目的是给光子晶体领域感兴趣的初学者的介绍，不是全面的光子晶体波导的介绍，如果想要对慢光，以及光子晶体波导进行深入的研究，还需要check一下经典的文章和书籍。

由于网上对典型的慢光光子晶体波导，即W1 PCW in a triangular lattice的仿真介绍甚少，所以我也希望是抛砖引玉吧，为大家的仿真提供一些小的指导和帮助。

我的仿真工作基本上都是在comsol上完成的，comsol上使用可视化的建模流程比用python建模要简单很多，而且计算结果的处理要容易很多，条件允许的情况下我还是建议新手用comsol试一试。

额外说一点，由于有一些PDK和版图的工具还是使用python，如果读者是一个新手想要入门，能掌握一下python技能还是很重要的。

最后，希望本文能够对大家有些帮助。之后有时间了还会更新一些类似关于慢光的计算，传输的计算，半导体的仿真的一些简单的入门教程，都是基于开源工具平台上的。有需要的话之后我也许写一些使用comsol和lumerical进行相关的仿真的介绍。
