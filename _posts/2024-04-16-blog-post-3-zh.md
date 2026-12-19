---
lang: zh
alt_url: /posts/2024/04/Introduction-3/
title: 'Meep installation on Ubuntu (WSL on Windows + VS Code)'
excerpt: ""
date: 2024-04-16
permalink: /zh/posts/2024/04/Introduction-3/
header:
  overlay_image: https://paoe-dejili.github.io/assets/images/Blog_images2.jpg
  caption: "Photo credit: [**UnsplashのNASAが撮影した写真**](https://unsplash.com/ja/%E5%86%99%E7%9C%9F/Q1p7bh3SHj8)"   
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
    image_alt: "image"
    text: "Image from MEEP Wiki"
toc: true
---
（中文）

# Foreword 

**[注意]**: 关于Meep的安装，知乎用户 [knife lee](https://knifelees3.github.io/) 的文章总结得很全，建议去看 [Meep教程(1)](https://zhuanlan.zhihu.com/p/162148062)。          

**[Notice]**: The installation of Meep on both Ubuntu and Windows Subsystem for Linux (WSL) is summarized well in the Chinese blog [Meep教程(1)](https://zhuanlan.zhihu.com/p/162148062). Check it.         

**<font color=blue>[Notice]: For those with a Linux desktop, this procedure also works without WSL.</font>**         

***

# Hardware

**[pymeep](https://meep.readthedocs.io/en/latest/)** (*supports both serial and parallel*) is a free and open-source software package for electromagnetic simulation via the FDTD method.

For me, I chose an **i9-10980XE** and **128G RAM (32Gx4)** to perform an affordable simulation considering the simulation time and the scale of my model.

***

# Installation (Windows + WSL + VS Code)
##  <font color=red>SERIAL EDITION</font>
### 1. Install Ubuntu subsystem on Windows WSL2
> Find Ubuntu in Microsoft Store     
<!-- ![Install](https://paoe-dejili.github.io/assets/images/Ubuntu_Win.jpg) -->
![Install](http://paoe-dejili.github.io/assets/images/Ubuntu_Win.jpg){:height="50%" width="50%"}     
If the installation fails, check this page → **[Learn.Microsoft](https://learn.microsoft.com/en-us/windows/wsl/install)**

### 2. Download and install Miniconda.
>
Make a new folder
~~~
mkdir MEEP_Install
cd MEEP_Install
~~~
Download **Miniconda** and install it
~~~
wget https://repo.continuum.io/miniconda/Miniconda3-latest-Linux-x86_64.sh -O miniconda.sh
bash miniconda.sh
~~~
**<font color=red>Note:</font> Don't forget to type <font color=red>y</font>.**

### 3. Check Python
>
~~~
which python
~~~
If there is no output
~~~
export PATH=/home/<username>/miniconda3/bin/:$PATH
source ~/.bashrc
~~~
**<font color=red>Note:</font> Don't forget to change <font color=red>username</font> to your Linux username.**
~~~
which python
~~~
If the output looks like this, go to the next step.
![Python](http://paoe-dejili.github.io/assets/images/Python_Check.jpg)     

### 4. Create a conda environment for simulation
>
~~~
conda create -n OEIC
conda activate OEIC
~~~
Check your environments using this command:
~~~
conda env list
~~~

### 5. Install Meep and JupyterLab
>
~~~
conda install -c conda-forge pymeep
conda install -c conda-forge pymeep-extras
pip install jupyterlab
~~~

### 6. Check the Meep installation in Jupyter Notebook
>
Open JupyterLab
~~~
jupyter lab
~~~
Copy the URL to your web browser
![JUP_INS](http://paoe-dejili.github.io/assets/images/Jupyter_URL.jpg)     
Open a notebook from the JupyterLab launcher and type this Python code
~~~
import meep as mp
~~~
If there is no output, your installation succeeded.
![JUP_S](http://paoe-dejili.github.io/assets/images/Jupyter_Success.jpg)

***

##  <font color=red>PARALLEL EDITION</font>

**Step 1 to 3: Same as serial edition**

### 4. Create conda environment for parallel simulation
>
~~~
conda create -n OEIC_Parallel
conda activate OEIC_Parallel
conda env list
~~~           

### 5. Install the parallel Meep edition and JupyterLab
>
~~~
conda install -c conda-forge pymeep=*=mpi_mpich_*
pip install jupyterlab
~~~
              

### 6. Check the parallel Meep installation in Jupyter Notebook
>
**Same procedure as SERIAL EDITION** 
If you see this output, your installation succeeded.
![JUP_P](http://paoe-dejili.github.io/assets/images/Jupyter_Success_Parallel.jpg)
                  
***

<!-- # Create workspace on VScode -->
##  <font color=red>CONNECT WITH VS CODE</font>

### 1. Install these extensions
>
![EXT_PY](http://paoe-dejili.github.io/assets/images/EXT_PY.jpg)
![EXT_JUP](http://paoe-dejili.github.io/assets/images/EXT_JUP.jpg)
![EXT_WSL](http://paoe-dejili.github.io/assets/images/EXT_WSL.jpg)
### 2. Connect WSL to VS Code
>
At the top of VS Code
~~~
type > you can find WSL
~~~
![VSC_WSL](http://paoe-dejili.github.io/assets/images/VSCODE_WSL.jpg)
Choose the Python environment
![VSC_WSL_ENV](http://paoe-dejili.github.io/assets/images/VSC_WSL_ENV.jpg)
Create a file with the <font color=red>.ipynb</font> extension. If there is no output, your installation succeeded.
![VSC_WSL_SUC](http://paoe-dejili.github.io/assets/images/VSCODE_WSL_SUC.jpg)

**<font color=red>[Notice:]</font> This procedure is the same for the parallel edition. Choose the <font color=red>OEIC_Parallel</font> environment.**

***
# Installation Finished
##  <font color=red>NOW ENJOY CODING</font>


