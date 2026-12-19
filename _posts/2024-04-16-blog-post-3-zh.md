---
lang: zh
alt_url: /posts/2024/04/Introduction-3/
title: '在 Ubuntu 上安装 Meep（Windows WSL + VS Code）'
excerpt: ""
date: 2024-04-16
permalink: /zh/posts/2024/04/Introduction-3/
header:
  overlay_image: https://paoe-dejili.github.io/assets/images/Blog_images2.jpg
  caption: "图片来源：[**Unsplash 的 NASA 摄影作品**](https://unsplash.com/ja/%E5%86%99%E7%9C%9F/Q1p7bh3SHj8)"   
tags:
  - Introduction 
  - Simulation 
  - Install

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
    text: "图片来自 MEEP Wiki"
toc: true
---
# 前言 

**[注意]**: 关于Meep的安装，知乎用户 [knife lee](https://knifelees3.github.io/) 的文章总结得很全，建议去看 [Meep教程(1)](https://zhuanlan.zhihu.com/p/162148062)。          

**[说明]**：关于 Ubuntu 与 Windows Subsystem for Linux（WSL）上的 Meep 安装，上述中文博客 [Meep教程(1)](https://zhuanlan.zhihu.com/p/162148062) 中已有很好的总结，建议参考。         

**<font color=blue>[说明]：使用 Linux 桌面的读者，即使不用 WSL，也可以按以下步骤操作。</font>**         

***

# 硬件

**[pymeep](https://meep.readthedocs.io/en/latest/)**（同时支持串行与并行）是一个免费开源的电磁仿真软件包，采用 FDTD 方法。

我选择了 **i9-10980XE** 和 **128G 内存（32G×4）**，在兼顾仿真时间和模型规模的情况下进行计算。

***

# 安装（Windows + WSL + VS Code）
##  <font color=red>串行版</font>
### 1. 在 Windows WSL2 上安装 Ubuntu 子系统
> 在 Microsoft Store 中搜索 Ubuntu     
<!-- ![Install](https://paoe-dejili.github.io/assets/images/Ubuntu_Win.jpg) -->
![Install](http://paoe-dejili.github.io/assets/images/Ubuntu_Win.jpg){:height="50%" width="50%"}     
如果安装失败，请查看此页面 → **[Learn.Microsoft](https://learn.microsoft.com/en-us/windows/wsl/install)**

### 2. 下载并安装 Miniconda。
>
新建一个文件夹
~~~
mkdir MEEP_Install
cd MEEP_Install
~~~
下载 **Miniconda** 并安装
~~~
wget https://repo.continuum.io/miniconda/Miniconda3-latest-Linux-x86_64.sh -O miniconda.sh
bash miniconda.sh
~~~
**<font color=red>注意：</font>别忘了输入 <font color=red>y</font>。**

### 3. 检查 Python
>
~~~
which python
~~~
如果没有输出
~~~
export PATH=/home/<username>/miniconda3/bin/:$PATH
source ~/.bashrc
~~~
**<font color=red>注意：</font>别忘了把 <font color=red>username</font> 改成你的 Linux 用户名。**
~~~
which python
~~~
如果输出像下面这样，就进入下一步。
![Python](http://paoe-dejili.github.io/assets/images/Python_Check.jpg)     

### 4. 为仿真创建 conda 环境
>
~~~
conda create -n OEIC
conda activate OEIC
~~~
使用以下命令查看环境：
~~~
conda env list
~~~

### 5. 安装 Meep 和 JupyterLab
>
~~~
conda install -c conda-forge pymeep
conda install -c conda-forge pymeep-extras
pip install jupyterlab
~~~

### 6. 在 Jupyter Notebook 中检查 Meep 安装
>
打开 JupyterLab
~~~
jupyter lab
~~~
把 URL 复制到浏览器中
![JUP_INS](http://paoe-dejili.github.io/assets/images/Jupyter_URL.jpg)     
在 JupyterLab 启动器中打开一个 notebook，并输入以下 Python 代码
~~~
import meep as mp
~~~
如果没有输出，说明安装成功。
![JUP_S](http://paoe-dejili.github.io/assets/images/Jupyter_Success.jpg)

***

##  <font color=red>并行版</font>

**第 1 至 3 步与串行版相同**

### 4. 为并行仿真创建 conda 环境
>
~~~
conda create -n OEIC_Parallel
conda activate OEIC_Parallel
conda env list
~~~           

### 5. 安装并行版 Meep 和 JupyterLab
>
~~~
conda install -c conda-forge pymeep=*=mpi_mpich_*
pip install jupyterlab
~~~
              

### 6. 在 Jupyter Notebook 中检查并行版 Meep 安装
>
**与串行版步骤相同** 
如果你看到这个输出，说明安装成功。
![JUP_P](http://paoe-dejili.github.io/assets/images/Jupyter_Success_Parallel.jpg)
                  
***

<!-- # Create workspace on VScode -->
##  <font color=red>连接 VS Code</font>

### 1. 安装这些扩展
>
![EXT_PY](http://paoe-dejili.github.io/assets/images/EXT_PY.jpg)
![EXT_JUP](http://paoe-dejili.github.io/assets/images/EXT_JUP.jpg)
![EXT_WSL](http://paoe-dejili.github.io/assets/images/EXT_WSL.jpg)
### 2. 将 WSL 连接到 VS Code
>
在 VS Code 顶部
~~~
输入 > 就能找到 WSL
~~~
![VSC_WSL](http://paoe-dejili.github.io/assets/images/VSCODE_WSL.jpg)
选择 Python 环境
![VSC_WSL_ENV](http://paoe-dejili.github.io/assets/images/VSC_WSL_ENV.jpg)
创建一个扩展名为 <font color=red>.ipynb</font> 的文件。如果没有输出，说明安装成功。
![VSC_WSL_SUC](http://paoe-dejili.github.io/assets/images/VSCODE_WSL_SUC.jpg)

**<font color=red>[注意]：</font>并行版的步骤相同。请选择 <font color=red>OEIC_Parallel</font> 环境。**

***
# 安装完成
##  <font color=red>开始愉快地编程吧</font>


