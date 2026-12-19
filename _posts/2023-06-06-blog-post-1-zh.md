---
lang: zh
alt_url: /posts/2023/06/Introduction-1/
title: '开始学习与分析光子晶体前的推荐资料'
excerpt: ""
date: 2023-06-06
permalink: /zh/posts/2023/06/Introduction-1/

header:
  overlay_image: https://paoe-dejili.github.io/assets/images/Blog_images2.jpg
  caption: "图片来源：[**Unsplash 的 NASA 摄影作品**](https://unsplash.com/ja/%E5%86%99%E7%9C%9F/Q1p7bh3SHj8)"   
tags:
  - Introduction
  - Simulation 

layout: single 
author_profile: false 
read_time: false 
comments: true 
share: true 
related: false 
classes: wide 


sidebar:
    title: "常用链接"
    nav: Tools_Links_zh

---
# 前言 

这里不会详细总结基础知识。我强烈推荐 MIT 的《Photonic Crystals: Molding the Flow of Light》一书。学习基础知识有时会显得有些枯燥，建议大家在学习基础知识的同时动手做一些仿真。

<!-- The main task in my research is Si-based 2D photonic crystals on the SOI platform in the on-chip application. The examples in the following blogs are mainly 2D photonic crystals -->

***

<!-- 光子晶体的非常基础的内容在这里就不总结了，如果有需要的话我非常建议去看一下MIT的John D. Joannopoulos等人写的"Photonic Crystals: Molding the Flow of Light"，这本书好像国内已经有翻译版本了，是谭海云，吴雪梅老师的翻译版 “光子晶体 -控制光流”。

我的研究主要集中在硅基的二维光子晶体的片上应用，所以之后的分享的案例仿真会集中在二维光子晶体上面。

我建议在学习基础知识的时候穿插一些仿真工作，这样既能避免学习的无聊，也可以加深一些对光子晶体的理解。 -->

# 书籍与课程

* **[MIT Joannopoulos 研究组](http://ab-initio.mit.edu/about.html)**

1. 书籍《Photonic Crystals: Molding the Flow of Light》 **[链接](http://ab-initio.mit.edu/book/)**
2. 课程讲义 **[链接](http://ab-initio.mit.edu/photons/tutorial/)**

<!-- The basic knowledge of photonic crystal is summarized on their group website. Reading books, checking lecture slides and demos are helpful. -->

<!-- 光子晶体相关的基础知识我建议去查看MIT Joannopoulos Research Group的网站。网站上有免费提供的pdf版本的光子晶体书籍以及有相关课程的ppt，看书和ppt对于入门这个学科很重要，我建议前期可以多看看打好基础。在研究过程中也经常会有不太明白的也要去在书里找线索。 -->

* **YouTube 课程**

1. 使用光子晶体的电路（来自 NTT） **[链接](https://www.youtube.com/watch?v=to21DMDmR54&t=11s)**
2. NanoHub-U 频道：Nanophotonic modeling **[链接](https://www.youtube.com/watch?v=MajJX27I2BM&list=PLtkeUZItwHK7THwQcs3D48lfEAe-fDiBn&index=1)**

<!-- NanoHub-U also has their own website,([Link](https://nanohub.org/)) There are some lectures and tools, I'm not familiar with this site so if you are interested, please check it. -->

<!-- youtube有很多光子晶体相关的介绍和教程视频，对二维光子晶体器件结构介绍可以参考NTT的视频（第一个链接）[b站搬运](https://www.bilibili.com/video/BV1BR4y1s7nu/?spm_id_from=333.337.search-card.all.click&vd_source=a8dfdde41a35f956dd35800952dcf5ae)。youtube上Nanohub-U频道也有涉及到光子晶体的完整教学视频，可以去了解背景知识[b站搬运目前还没找到 QAQ]。 -->

***

# 仿真工具
以下是我根据个人经验整理的常用仿真软件。           
**注：仿真软件是用来验证研究想法的工具，学习仿真软件是学习工具的使用，不算是研究，不要本末倒置。**          

### 1. 商业软件
<!-- Simulation software is a tool to evaluation your design before farbrication and experiment. In research, your ideas/designs are most important, please don't put the cart before the horse. -->

<!-- 在研究过程中，仿真只是用来验证我们的想法的工具，仿真固然很重要，但请注意研究中最重要的是我们的想法，设计，所以请注意仿真在研究中的位置，请不要舍本逐末。 -->



<!-- Some popular commercial simulation software.  -->
<!-- I will give suggestions based on my own experiences: -->

<!-- * [COMSOL Multiphysics:](https://www.comsol.jp/)
  1. Feature:               (&hearts; &hearts; &hearts; &hearts; &hearts;) 
  2. License requirements:  (&hearts; &hearts; ) Paid License required, student free license is not available, evaluation license can be provided.
  3. Ease of Learning:      (&hearts; &hearts; &hearts; &hearts;) Demos are provided.

* [Ansys Lumerical:](https://www.lumerical.com/)
  1. Feature:               (&hearts; &hearts; &hearts; &hearts;) 
  2. License requirements:  (&hearts; &hearts; &hearts;) Paid License required, student free license is not available, evaluation license can be provided.
  3. Ease of Learning:      (&hearts; &hearts; &hearts;) Demos are provided.

* [Synopsys Rsoft:](https://www.synopsys.com/ja-jp/optical-solutions/rsoft-photonic-device-tools.html)
  1. Feature:               (&hearts; &hearts; &hearts;) 
  2. License requirements:  (&hearts; &hearts;) Paid License required, student free license is not available.
  3. Ease of Learning:      (&hearts; &hearts; &hearts; &hearts;) Demos are provided. -->

| 软件    | [COMSOL Multiphysics](https://www.comsol.jp/) | [Ansys Lumerical](https://www.lumerical.com/) | [Synopsys Rsoft](https://www.synopsys.com/ja-jp/optical-solutions/rsoft-photonic-device-tools.html) |
| ----------- | ----------- | ----------- | ----------- |
| 特点     | &hearts; &hearts; &hearts; &hearts; &hearts; | &hearts; &hearts; &hearts; &hearts; | &hearts; &hearts; &hearts; |
| 授权     | 付费授权 | 付费授权 | 付费授权 |
| 学习难度     | 有示例 | 示例较少 | 有示例 |         
                    

**注意：** 如果你自己或实验室已有授权，这些软件包的建模界面会更好用。 

***

<!-- If the license is not available and the high-performance simulation is also needed, I recommend you to try Opensource software. Unfortunately, the most commonly used Opensource software in this research field doesn't have a graphic, meanwhile, there are very few tutorials online. -->

### 2. 开源软件

<!-- I will recommend some of my familiar Opensource software below. -->

<!-- * [MIT MEEP:](https://github.com/NanoComp)
  1. Feature:               ((&hearts; &hearts; &hearts; &hearts; &hearts;) 
  2. License requirements:  ((&hearts; &hearts; &hearts; &hearts; &hearts;) Opensource license.
  3. Ease of Learning:      ((&hearts; / &hearts; &hearts; &hearts; &hearts;) Difficult for beginners (&hearts;), but it has a Python interface(&hearts; &hearts; &hearts; &hearts;).

* [Stanford, fan group, Legume:](https://github.com/fancompute)
  1. Feature:               (&hearts; &hearts; &hearts;) Powerful computing of the layered photonic crystals.
  2. License requirements:  (&hearts; &hearts; &hearts; &hearts; &hearts;) Opensource license.
  3. Ease of Learning:      ((&hearts; / &hearts; &hearts; &hearts; &hearts;) Difficult for beginners (&hearts;), but it has a Python interface(&hearts; &hearts; &hearts; &hearts;). -->

| 软件    | [MIT MEEP](https://github.com/NanoComp) | [Legume](https://github.com/fancompute) |
| ----------- | ----------- | ----------- |
| 特点     | &hearts; &hearts; &hearts; &hearts; &hearts; | &hearts; &hearts; &hearts; |
| 授权     | 开源许可 | 开源许可 |
| 学习难度     | 有示例（Python 接口） | 有示例（Python 接口）|

**注意：** 建议使用 Linux（Ubuntu）或在 Windows 上使用 WSL，以避免许多小问题。 

***

### 3. 其他强大的开源工具

 **[Fan Group 开发的软件](https://github.com/fancompute)**        
 **[GDSFactory](https://github.com/gdsfactory/gdsfactory)**        


***

<!-- There are also many excellent Opensource simulation software available, CHECK [software developed by fan group](https://github.com/fancompute), CHECK [GDSFactory](https://github.com/gdsfactory/gdsfactory), etc. Most of them have the Python interface.  -->

<!-- Based on my experience using commercial software for several years, I can say that, sometimes, the Opensource software can do specific jobs more efficiently. -->

# 推荐掌握的基础知识（至少）

<!-- 取决于你的研究方向，入门过程仅仅了解光子晶体的相关知识也是不够的，一些和你的研究方向息息相关的知识也是必须要去尽力了解和掌握的。 -->
<!-- At least, you need to get familiar to these fields. -->
<!-- 以我的研究方向为例，我分享一下非常建议去学习一下的知识。 -->
<!--1. Semiconductor and solid state physics many books and learning resources available, you can choose the resources you like by yourself  -->

| 项目      | 书籍 |
| ----------- | ----------- |
| 半导体 / 固体物理 | 任选一本即可 |
| 光子学   | [Photonics: Optical Electronics in Modern Communications](https://global.oup.com/academic/product/photonics-9780195179460?cc=jp&lang=en&) |
| 硅光子学   | [Silicon Photonics Design: From Devices to Systems](https://www.cambridge.org/core/books/silicon-photonics-design/BF3CF13E8542BCE67FD2BBC7104ECEAB) |


# 结语

<!-- Compare with other optical device simulations, the simulation of photonic crystal is 'HEAVY LOAD' because nanostructures require a high-quality mesh/resolution.  -->

光子晶体的评估是一项充满挑战的任务。

**希望你在科研中找到乐趣，保重。**

