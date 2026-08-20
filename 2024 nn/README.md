# README

```
In the Project:
│  dataset        <- 纯二进制文件
│  nn.c			  <- main func 在此
│  README.md
│  train.txt	  <- 训练所需数据集
└─ .vscode
	│   c_cpp_properties.json
	│   settings.json
	│   tasks.json
 	└─
```

~~**先阅读README是个好习惯**~~

这有几点说明：

【关于 `train.txt` 】开头的数字4代表着四组数据[^1 ]，后面是分类

| input[1] | input[2] | input[3] | input[4] | class[1] | class[2] |
| -------- | -------- | -------- | -------- | -------- | -------- |
| 0.1      | 0.2      | 0.3      | 0.4      | 1.0      | 0.0      |
| 0.5      | 0.6      | 0.7      | 0.8      | 0.0      | 1.0      |
| 0.9      | 1.0      | 1.1      | 1.2      | 1.0      | 0.0      |
| ...      | ...      | ...      | ...      | ...      | ...      |


```
4
0.1 0.2 0.3 0.4  1.0 0.0
0.5 0.6 0.7 0.8  0.0 1.0
0.9 1.0 1.1 1.2  1.0 0.0
1.3 1.4 1.5 1.6  0.0 1.0
```

想要重新训练就把 **dataset** 删掉

##### 激活函数

- 激活函数用的Sigmoid：

$$
\text{Sigmoid}(x)= (1 + e^x)^{-1}
$$
- 激活函数的导数(Sigmoid Derivative)直接抄的：

$$
\text{Sigmoid}'(x)= x×(1-x)
$$

##### 输入输出还有隐藏层

每一层就是线性运算：
$$
f(x) = W_{1,2,3...}x+b_{1,2,3...}
$$
用矩阵表述就是这样：
$$
f(A)=
\begin{bmatrix}
w_{11} & w_{12} & w_{13} \\
w_{21} & w_{22} & w_{23}
\end{bmatrix}
\times
\begin{bmatrix}
 x_1 \\
 x_2 \\
 x_3 \\
\end{bmatrix}
+
\begin{bmatrix}
b_1 \\
b_2 
\end{bmatrix}
$$
这里的$A$ 指的是一个具有三个特征维度的向量矩阵，也就是$\begin{bmatrix}
 x_1 \\
 x_2 \\
 x_3 \\
\end{bmatrix}$ ；但是在这里代码中我设定的是一个四个特征维度的向量矩阵。

看起来复杂其实它就是这样运算的：
$$
f(A)=
\begin{bmatrix}
w_{11} \times x_1 + w_{12} \times x_2+ w_{13} \times x_3 + b_1 \\
w_{21} \times x_1 + w_{22} \times x_2+ w_{23} \times x_3 + b_2
\end{bmatrix}
$$
可能会看不懂，毕竟我也是初学，说不明白 ，不过应该不影响使用。

本来打算一个txt搞定，结果想写的太复杂了。

综上。

[^1 ]: [四组数据] 其实就是一个输入有4个维度的特征
