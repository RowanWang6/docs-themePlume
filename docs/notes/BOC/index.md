---
title: "BOC Training Camp"
date: 2023-09-15 11:22:51
author: Xankon
permalink: /BOC/
---

# HTML

## 1. HTML 概览

- 我们常用的 HTML 标签有哪些？

  `div a p span img `

- 不同的 HTML 标签代表了什么含义？

  容器、超链接、段落等

- 常用的 HTML 标签属性都有哪些？

  `class id src href`

## 2. 结构标签

#### DOCTYPE 标签

`<!DOCTYPE html>` 就是通过 html 来告知浏览器这是一个什么类型的文档，一般它里面会包含 head 标签和 body 标签，用来标识文档的头部和主体。另外，如果在 html 根元素上定义了 lang 属性，就表示要为当前文档设置语言，这个操作更加利于语音及翻译工具明确在工作时要遵循的规则。

#### head

HTML 头部标签，用来描述文档的各种属性和信息及其相关的应用资源，它里面一般会包含 meta、title、link 及 script 子标签。

#### meta

元信息，多用来设置文档的编码或者针对搜素引擎的描述和关键词，再或者一些关于当前文档在手机端上如何显示的设置。

```html
<!-- 编码格式 -->
<meta charset="utf-8" />

<!-- 描述、关键字 -->
<meta name="Keywords" content="关键字1,关键字2,关键字3,关键字4" />
<meta name="Description" content="网页描述" />

<!-- 让浏览器优先选择指定内核渲染 -->
<meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />

<!--设置在手机上按照1:1缩放 -->
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
/>

<!-- 针对苹果手机的信息设置 -->
<meta name="apple-mobile-web-app-capable" content="yes" />

<!-- 网站开启对 web app 程序支持 -->
<!--在 web ap 应用下状态条（屏幕顶部）的颜色，默认值为default（白色）-->
<meta name="apple-mobile-web-app-status-bar-style" content="black" />

<!--将网页内容中的手机号码显示为拨号的超链接-->
<meta name="format-detection" content="telephone=no" />
```

#### body

文档内容标签，想在浏览器窗口中最终展示的内容就在这里书写。

#### header、footer

header 标签用于定义文档或节的页眉；footer 标签用于定义文档或节的页脚。

#### script

script 标签用于在 HTML 文档中插入一段 JavaScript 代码，一般放置在 body 标签的底部，在 src 属性中写入具体的代码位置。

## 3. 文本标签

## 4. 资源标签

## 5. 表格标签

#### 常用表格标签

| 标签属性 |       属性说明       |
| :------: | :------------------: |
|  table   |     定义表格元素     |
|    tr    |    定义表格中的行    |
|    th    | 定义表格中表头单元格 |
|    td    | 定义表格中标准单元格 |

## 6. 表单标签

#### form

form 就是表单标签，用于定义表单，其主要包含 action 和 method 两个属性。

- action 用于指定提交到服务器上的 URL
- method 用于指定提交方式，一般为 POST

#### input

input 为用户输入内容的标签，根据其 type 属性不同，其输入的形态也不一样，比如：

|        常用属性        |  常用 type 类型   |
| :--------------------: | :---------------: |
|     type 输入类型      |   text 文本输入   |
|     name 输入名称      |  number 数字输入  |
|      value 输入值      | password 密码输入 |
| placeholder 预显示字段 |    radio 单选     |
|  disabled 是否被禁用   |   checkbox 多选   |
|   readonly 是否只读    |  color 颜色输入   |
|   required 是否必填    |  email 邮箱输入   |
|                        |  range 范围输入   |
|                        |   date 日期输入   |
|                        |    submit 提交    |
|                        |    hidden 隐藏    |
|                        |    reset 重设     |

## 7. 挑战 1

# CSS

## 1. CSS 基础

#### CSS 规则

每个编程语言都会有自己的语法规则，CSS 自然也不例外，一个 CSS 规则由选择器和属性组组成：

- 选择器，用来选择需要添加样式的元素；
- 在属性组中，每一个属性和属性值的组合可以设置 HTML 内容的样式。比如，我想让元素字体颜色变为红色，那么就可以设置一个属性组 color: red （其中 color 是属性，red 就是属性值）。

#### CSS 使用方法

CSS 的使用方式有三种不同的方式：内嵌式、内联式 、外联式。这里先简单了解，后面会有具体应用。

- 内嵌：通过元素的 style 属性把样式内容书写在元素上。

```
<span style="font-size: 15px; color: #FFF;">Hello World</style>
<h1 style="font-family: Arial;">Hello World</h1>
```

- 内联：通过 style 标签，将样式内容书写在页面中，**并且 style 标签的位置一般放置在 head 结束标签之前。**

```
<head>
<style type="text/css">
body {background-color:yellow;}
p {color:blue;}
</style>
</head>
```

- 外联：通过引用外部的 CSS 文件，将样式引入当前文档中进行使用。当样式需要被应用到很多页面的时候，外部样式表将是理想的选择。使用外部样式表，你就可以通过更改一个文件来改变整个站点的外观。

```
<head>
<link rel="stylesheet" type="text/css" href="mystyle.css">
</head>
```

**在实际开发过程中，为了实现结构与样式的分离标准，使代码更加清晰直观，建议统一使用外联式来书写 CSS 代码。**

#### CSS 单位

网页样式设置中肯定会涉及宽高大小等，所以 CSS 当中是需要有单位概念的，可以分为长度单位和颜色单位。

长度单位又分为绝对单位和相对单位：

- 绝对单位是指与屏幕像素点保持绝对一致，我们使用得最多的是绝对单位 px，也就是像素。
- 相对单位是指屏幕像素点与屏幕大小的等比例单位值，有 em 和 rem。

颜色单位使用最多的有 Hex 、rgb 和 rgba：

- rgb 和 rgba 不同地方在于，rgba 是在 rgb 的基础上多了一个颜色透明度的参数值；
- 而在没有透明度的颜色上建议使用 Hex 色值；
- 在有透明度的颜色上建议使用 rgba。

#### 样式重设

由于不同的浏览器的默认样式都不同，这导致我们编写的样式代码在不同浏览器上会有不一样的展示，也就是所谓的**浏览器样式兼容性**。因此，在页面开发时，我们需要对所有浏览器的默认样式进行统一设定，这样就可以避免出现相同代码在不同浏览器上展示效果不一致的现象。

当然，现在有很多专门用于实现样式重置的解决方案，主流的就有 Normalize、Reset 和通配符设置法。

- Normalize.css 保护了有价值的默认值，而 Reset 则是用来为几乎所有元素添加默认样式的方式，强行使元素有相同的视觉效果。所以相比之下，Normalize.css 保持了更多浏览器的默认样式。这就意味着，你不用再为所有的公共元素重新设置样式。当一个元素在不同的浏览器中有不同的默认值时，Normalize.css 会力求让这些样式保持一致，并尽可能与开发标准相符合。
- Reset 的目的，是将所有的浏览器的自带样式重置掉，这样更易于保持各浏览器渲染的一致性。
- 通配符设置，使用通配符 \* 选择器把浏览器中所有的元素都统一设置。

**那么在开发当中我们该如何选择呢？**

- 如果我们需要 1:1 还原设计稿，那么就要对页面样式进行精准控制，所以建议使用 Reset，这样就能去除多余的样式，更方便计算。
- 如果在项目中需要灵活插入文本内容，或者在大型项目中涉及多个页面，存在富文本内容插入的区域，此时就建议保留内容的默认样式，一般使用 Normalize.css。
- 在我们的教学示例中，我们对样式的要求并不特别高，可以使用通配符快速完成重置设置。

## 2. CSS 选择器

CSS 的选择器是一种组合模式，可以选取到需要组合，进行元素(标签)样式的控制。下面的表格展示了不同的选择器及使用方式，不同的选择器可以任意组合使用：

|     选择器类型     |         使用方式          |
| :----------------: | :-----------------------: |
|    通配符选择器    |         （ \* ）          |
|     元素选择器     |       （ element )        |
|    class 选择器    |        （ .class )        |
|     id 选择器      |         （ #id ）         |
|     后代选择器     |         （Ｅ Ｆ）         |
|    子元素选择器    |         ( E > F )         |
| 相邻兄弟元素选择器 |         ( E + F )         |
|   通用兄弟选择器   |      （ Ｅ 〜 Ｆ ）       |
|     群组选择器     | （selector1,…,selectorN） |
|     属性选择器     |        ( E[attr] )        |
|     否定选择器     |       （ :not(E) ）       |
|   动态伪类选择器   |       （ :hover ）        |
|    伪元素选择器    |       （ :before ）       |
|    :nth 选择器     |      :nth（ :an+b ）      |

上述的选择器，代表了不同的选择方式，我们可以使用这些不同的选择器具体操作某个元素（标签），也可以进行组合使用。下面我们就对不同的选择器的不同使用方式，进行逐个讲解。

#### 页面准备

首先我们要新建一个 HTML 文档，使用 style 标签在当前页面中设置样式代码，然后使用以下 CSS 命令来查看不同选择器带来的样式呈现。

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>CSS Select</title>
  </head>
  <body>
    <ul>
      <li data="attr-data">1</li>
      <li class="klass">2</li>
      <li class="klass">3</li>
      <li id="testID">4</li>
      <li><span>5</span></li>
      <li><span>6</span></li>
      <li><a href="https://www.baidu.com">百度</a></li>
    </ul>
  </body>
</html>
```

在浏览器中打开这个 HTML 文档后，我们可以看到到浏览器的一些默认样式，例如 margin 和 padding 属性带来的默认边距。页面准备好之后，就可以使用选择器来控制元素了。

#### 通配符选择器（ \* ）

通配符选择器可以选择所有元素，也可以选择某个元素下的所有元素（这里的元素是指标签）。在不同的浏览器下，不同元素默认的内外边距都是不同的。

下面我们就使用通配符来选中所有元素， 然后利用 CSS 将内外边距的值设置为零，最后就会发现界面上的 1 ～ 6 在展示时就不再存有默认的上下间距了。

```
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <title>CSS Select</title>
  <style>
    * {
      margin: 0;
      padding: 0;
    }
  </style>
</head>

<body>
  <ul>
    <li data="attr-data">1</li>
    <li class="klass">2</li>
    <li class="klass">3</li>
    <li id="testID">4</li>
    <li><span>5</span></li>
    <li><span>6</span></li>
    <li><a href="https://www.baidu.com">百度</a></li>
  </ul>
</body>

</html>
```

#### 元素选择器（element)

下面的实例用来演示如何选择 body 元素并设置一个浅灰色背景。

```
body{
    background: #f1f1f1;
}
```

#### class 选择器（.class）

下面的语法表示选中 class 属性值为 klass 的所有元素，然后将这些元素们的字体颜色设置为红色。

```
.klass{
    color: red;
}
```

#### id 选择器 （#id）

选择 id=“testID” 的元素，如下设置 id 的元素颜色为蓝色。

```
#testID{
    color: blue;
}
```

#### 后代选择器（Ｅ Ｆ）

这里的 E 用来表示祖先元素（祖先元素是指包裹其他元素的元素）而 F 就是它的后代元素（后代元素是指被包裹的元素），比如以下示例表示选中 li 下所有 span 元素，并且将字体设置为绿色。

```
li span{
    color: green;
}
```

#### 子元素选择器（E > F）

子元素选择器只能选择某元素的子元素，其中 E 为父元素，而 F 为子元素，其中 E>F 所表示的是选择Ｅ元素下的所有子元素Ｆ。

这和后代选择器（Ｅ Ｆ）不一样，在后代选择器中，Ｆ是Ｅ的后代元素，而子元素选择器Ｅ > F，**其中Ｆ仅仅是Ｅ的子元素（隔代无法选中）。**

```
li>span{
    color: orange;
}
```

#### 相邻兄弟元素选择器（E + F）

相邻兄弟选择器可以选择紧接在另一元素后的元素，而且它们具有一个相同的父元素，换句话说，EF 两元素具有一个相同的父元素，而且Ｆ元素在Ｅ元素后面，而且相邻，这样我们就可以使用相邻兄弟元素选择器来选择Ｆ元素。以下设置 id 为 testID 的下一个 li 元素的背景色。

```
#testID+li{
    background: #ccc;
}
```

#### 通用兄弟选择器（Ｅ 〜 Ｆ）

通用兄弟元素选择器是 CSS3 新增加一种选择器，这种选择器将选择某元素后面的所有兄弟元素，它们也和相邻兄弟元素类似，需要在同一个父元素之中。换句话说，E 和 F 元素是属于同一父元素之内，并且 F 元素在 Ｅ 元素之后，那么 E ~ F 选择器将选择中所有 Ｅ 元素后面的 Ｆ 元素。以下设置 id 为 testID 之后所有 li 元素的背景色。

```
#testID~li{
    background: #ccc;
}
```

#### 群组选择器（selector1,…,selectorN）

群组选择器是将具有相同样式的元素分组在一起，每个选择器之间使用逗号“，”隔开，这个逗号告诉浏览器，规则中包含多个不同的选择器，以下设置 class="klass"及 id="testID"的背景色。

```
#testID,.klass{
    background: #ccc;
}
```

#### 属性选择器（E[attr]）

使用 CSS3 属性选择器，你可以只指定元素的某个属性，或者你还可以同时指定元素的某个属性和其对应的属性值。

- E[attr]：只使用属性名，但没有确定任何属性值。
- E[attr=“value”]：指定属性名，并指定了该属性的属性值。
- E[attr~=“value”]：指定属性名，并且具有属性值，此属性值是一个词列表，并且以空格隔开，其中词列表中包含了一个 value 词，而且等号前面的“〜”不能不写。
- E[attr^=“value”]：指定了属性名，并且有属性值，属性值是以 value 开头的。
- E[attr$=“value”]：指定了属性名，并且有属性值，而且属性值是以 value 结束的。
- E[attr*=“value”]：指定了属性名，并且有属性值，而且属值中包含了 value。
- E[attr|=“value”]：指定了属性名，并且属性值是 value 或者以“value-”开头的值（比如说 zh-cn）。

以下设置有 data 属性的 li 元素的背景色。

```
li[data]{
    background: #ccc;
}
```

#### 否定选择器（ :not(E) ）

在选择的元素中排除 E 元素之后的的每个元素。以下是 li 元素中除了 id 为 testID 的元素，字体大小都为 12px。

```
li:not(#testID){
    font-size: 12px;
}
```

#### 动态伪类选择器

这些伪类并不存在于 HTML 中，而只有当用户和网站交互时才能体现出来。

动态伪类包含两种，第一种是我们在链接中常看到的锚点伪类，如:link、:visited；另外一种被称作用户行为伪类，如
:hover、:active、:focus。

- :link 链接没有被访问时，前景色为灰色。
- :visited 链接被访问过后。前景色为黄色。
- :hover 鼠标悬浮在链接上时，前景色为绿色。
- :active 鼠标点中激活链接那一下，前景色为蓝色。
- :focus 用于元素成为焦点，这个经常用在表单元素上。

```
li a:link{
    color: gray;
}
li a:visited{
    color: yellow;
}
li a:hover{
    color: green;;
}
li a:active{
    color: blue;
}
```

#### 伪元素选择器

- ::first-line（选择元素的第一行）
- ::first-letter（选择文本块的第一个字母）
- ::before （给元素的前面**插入**内容，无 content 内容就不会有反应）
- ::after （给元素的后面**插入**内容，无 content 内容就不会有反应）

```
#testID::before{
    content: 'A'
}
#testID::after{
    content: 'D'
}
#testID::first-letter{
    color: #333;
}
#testID::first-line{
    background: #f1f1f1;
}
```

#### :nth 选择器

- :first-child，选择某个元素的第一个子元素
- :last-child，选择某个元素的最后一个子元素
- :nth-child(n)，选择某个元素的一个或多个特定的子元素
- :nth-last-child(n)，选择某个元素的一个或多个特定的子元素，从这个元素的最后一个子元素开始算
- :nth-of-type(n)，选择指定的元素
- :nth-last-of-type(n)，选择指定的元素，从元素的最后一个开始计算
- :first-of-type，选择一个上级元素下的第一个同类子元素
- :last-of-type，选择一个上级元素的最后一个同类子元素
- :only-child，选择的元素是它的父元素的唯一一个子元素
- :only-of-type，选择一个元素是它的上级元素的唯一一个相同类型的子元素
- :empty，选择的元素里面没有任何内容

(n)可使用公式 (an + b)。描述：表示周期的长度，n 是计数器（从 0 开始），b 是偏移值。

```
li:first-child::after{
    content: 'first-child'
}
li:last-child::after{
    content: 'last-child'
}
li:nth-child(4){
    font-size: 12px;
}
```

在了解了 CSS 中各类选择器之后，接下来我们就通过一段代码来进行语法练习。

#### 语法练习

可以通过以下代码，进一步了解 CSS 中各类选择器。

- HTML 结构

```
<div class="gird-list">
  <div class="gird-item">1</div>
  <div class="gird-item">2</div>
  <div class="gird-item">3</div>
  <div class="gird-item">4</div>
  <div class="gird-item">5</div>
  <div class="gird-item">6</div>
  <div class="gird-item">7</div>
  <div class="gird-item">8</div>
  <div class="gird-item">9</div>
</div>
```

- CSS 样式

```
/*定义容器大小、居中*/
.gird-list{
  margin: 100px auto 0;
  width: 600px;
  height: 600px;
  background: #f1f1f1;
  font-size: 0;
}
/*所有项目*/
.gird-item{
  display: inline-block;
  box-sizing: border-box;
  width: 200px;
  height: 200px;
  font-size: 12px;
  border-top: 1px solid #333;
  border-left: 1px solid #333;
}
/*所有序号以3为倍数的元素*/
.gird-item:nth-child(3n){
  border-right: 1px solid #333;
}
/*从第7个开始所有项目*/
.gird-item:nth-child(n + 7){
  border-bottom: 1px solid #333;
}
/*第5个项目*/
.gird-item:nth-child(5){
  background: #666;
}
/*第1个项目*/
.gird-item:first-child{
  background: #666;
}
/*最后1个项目*/
.gird-item:last-child{
  background: #666;
}
/*第3个项目且鼠标悬浮的时候*/
.gird-item:nth-child(3):hover{
  background: #999;
}
```

#### 逗号分隔选择器

当两个选择器之间有空格的情况下，代表的是子类选择器。.a .b{} 代表的是 b 类是 a 的子类。而两个选择器之间没有空格的情况下，代表的是同时拥有两个类名的标签。

```
<div class="a b"></div>
.a .b{}
```

当两个选择器之间是逗号的情况下，代表的两个并列的类选择器。

```
<div class="a"></div>
<div class="b"></div>
.a,.b{}
```

在使用选择器时，不同的选择器可能会作用在同一个元素上，那么这种情况下，哪个选择器会起作用呢？这就需要有一定的优先级规则了，也就是不同的选择器的权重问题，接下来，我们一起看一下 CSS 的权重问题。

#### 权重比较

CSS 的权重可以分为 6 级：

|  级别  |                   说明                   |
| :----: | :--------------------------------------: |
| 第一级 | !important 无穷大；它的权重最高； 正无穷 |
| 第二级 |          内嵌样式(style)；1000           |
| 第三级 |              id 选择器；100              |
| 第四级 |         类选择器，伪类选择器；10         |
| 第五级 |       标签选择器。伪元素选择器; 1        |
| 第六级 |      继承的样式，\*通配符的样式。 0      |

它们的权重依次降低，那么当出现多个选择器时，在同一行的选择器权重相加即可；**当两个混合选择器权重相同时优先选择后面的选择器。**

## 3. 文本样式

#### HTML 结构

以下 HTML 结构为示范：

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Text Select</title>
    <link rel="stylesheet" href="text-test.css">
</head>
<body>
    <p class="text-test">技术成就梦想之美</p>
</body>
```

#### 文字颜色

定义文本颜色可以为：HexColor（十六进制颜色值），如 #ff00ff ；rgb & rgba；hsl & hsla，比如下面这段代码：

```
.text-test{
    color: #35b558;
}
```

#### 字体

在字体中包括了字体尺寸、字体族、字体风格、字体粗细等。

**尺寸（font-size）**：定义字体大小，单位可以为 px 、 em 、 rem ，有以下几个取值选项。

- 绝对值 xx-small | x-small | small | medium | large | x-large | xx-large；
- 相对值 larger | smaller；
- 长度；
- 百分数，相对父元素计算值，以父级元素为基础进行等比例设置。

```
.text-test{
  font-size: 24px;
}
```

**字体族（font-family）**：字体族是不同的一类字体样式，具有某种共同的样式特征，如下所示。

- 使用英文逗号分隔字体族名称；
- 初始值由浏览器设置决定，可继承；
- 字体族名称可指定的具体字体的名称，比如"times"、“courier”、“arial”；
- 字体族名称可指定通常字体系列名称，比如：“serif”、“sans-serif”、“cursive”、“fantasy”、“monospace”；
- 英文字体放在中文字体的前面；
- 最后总是添加通用字体族；

#### 通常字体族

|         名称         |                                    描述                                     |                                  举例                                   |
| :------------------: | :-------------------------------------------------------------------------: | :---------------------------------------------------------------------: |
|    serif(衬线体)     |                    衬线体有爪形的衬线并且笔划粗细有变化                     |            Centaur,Garamond,Caslon,Baskerville,Didot,Bodoni             |
| sans-serif(无衬线体) |                完全抛弃装饰衬线，笔画粗细对比小，x 高度较高                 | Helvetica,Franklin Gothic,Futura,Gill Sans,Optima,Univers,Myriad,Avenir |
|   cursive(手写体)    |         一般具有连笔(joining strokes)或者其它除斜体字体外的手写特征         |                              Comic Sans MS                              |
|   fantasy(幻想体)    | 主要是装饰性的，但仍然具有字符表现(与不表现字符的 Pi 或者 Picture 字体相反) |                            Bodoni Ornaments                             |
|  monospace(等宽体)   |                        所有字形都具有相等的固定宽度                         |                                  Menlo                                  |

那么在一个字体族中，如何选择具体的字体样式呢？这就要涉及匹配算法了。

#### 字体的匹配算法

1. 浏览器会先获取一个系统字体列表
2. 对元素中每一个字符，使用 font-family 属性及其他属性进行匹配，如果能匹配就暂定该字体
3. 如果步骤 2 没有匹配上，选择下一个可选的 font-family 执行步骤 2
4. 如果匹配到一个字体，但是字体中没有该字符，继续对下一个可选 font-family 执行步骤 2
5. 如果没有匹配到字体，使用浏览器默认字体

```
.text-test{
    font-size: 24px;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
```

**风格（font-style）**

定义字体的风格有：默认值标准体、斜体、倾斜体

|   值    |             描述             |
| :-----: | :--------------------------: |
| normal  | 浏标准的字体样式（ 默认值 ） |
| italic  |        斜体的字体样式        |
| oblique |        倾斜的字体样式        |
| inherit |     从父元素继承字体样式     |

**粗细（font-weight）**

定义文字的粗细程度，取值为：normal | bold | bolder | lighter | 100 | 200 | … | 900

| 数值 |           含义           |
| :--: | :----------------------: |
| 100  |           Thin           |
| 200  | Extra Light(Ultra Light) |
| 300  |          Light           |
| 400  |          Normal          |
| 500  |          Medium          |
| 600  |   Semi Bold(Demi Bold)   |
| 700  |           Bold           |
| 800  |  Extra Bold(Ultra Bold)  |
| 900  |       Black(Heavy)       |

比如 font-weight:400; // 把某元素的粗细程度定义为正常，注意：font-weight 的值在之后的开发中，使用数值表示。

**字体样式（font）**

可以按顺序设置如下属性：

1. font-style
2. font-variant
3. font-weight
4. font-size/line-height
5. font-family

可以不设置其中的某个值，比如 font:100% verdana; 也是允许的。未设置的属性会使用其默认值，例如小米官网的字体设置：

```
font: 14px/1.5 "Helvetica Neue", Helvetica, Arial, "Microsoft Yahei", "Hiragino Sans GB", "Heiti SC", "WenQuanYi Micro Hei", sans-serif;
```

#### 行高

行高是指元素所属 line box 所占有的高度，它的初始值为 normal，取值有长度、数字、百分比，其中段落一般取值为 1.4 ～ 1.8，就像下述代码呈现的样子。

```
.text-test{
    font-size: 24px;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    line-height: 1.5;
}
```

另外，如果你想进行单行文本垂直居，当高为 height 为 40px 的时候，你可以设置字体的行高和高相等 line-height 40px，这样文字就会在这个 40px 的高度中居中。

#### 对齐

定义文本在容器中的对齐方式，初始值由 HTML 的 dir 属性决定，可继承，具体的对齐方式如下表所示，表格中展示了不同的对齐方式。

|  取值   |   含义   |
| :-----: | :------: |
|  left   |  左对齐  |
|  right  |  右对齐  |
| center  |   居中   |
| justify | 两端对齐 |

```
.text-test{
  text-align: center; // 文本在容器中居中
}
```

#### 间距

定义字符之间的距离，比如下面这段代码。

```
.text-test{
  letter-spacing: .5px;
}
```

#### 缩进

指定文本缩进，取值 length 或者 percentage，初始值为 0。

```
.text-test{
  text-indent: 20px;
}
```

#### 装饰效果

定义文本的一些装饰效果，如下划线、删除线等，具体使用方式如下表所示，可以展示不同不同的装饰效果。

|     取值     |  含义  |
| :----------: | :----: |
|     none     |  没有  |
|  underline   | 下划线 |
| line-through | 中划线 |
|   overline   | 上划线 |

```
a {
    text-decoration: none;
}
```

#### 空白符处理

HTML 展示空白符的策略会把连续的空白符号合成一个，再换行不会直接换行。white-space 就是指定空白符该如何处理，比如`white-space: nowrap; //`文字不换行。

|  取值  |   含义   |
| :----: | :------: |
| normal | 正常行为 |
| nowrap |  不换行  |
|  pre   |   换行   |

#### 单词换行

指定是否允许单词中间换行，比如 word-break: break-all 则表示允许在一个完整的单词内进行换行。

|   取值    |             含义             |
| :-------: | :--------------------------: |
|  normal   |           正常行为           |
| break-all |       允许在单词内换行       |
| keep-all  | 只能在半角空格或连字符处换行 |

#### 自定义字体

除了电脑中自带的一些常见字体之外，在网页中的字体也可以自定义，就类似手机主题一样，但是我们自己制作一套字体难度是非常大的。

不过无所不能的网友们，已经制作了很多好看的字体并分享出来了，比如 Iconfont 就是国内功能很强大且图标内容很丰富的矢量图标库，提供矢量图标下载、在线存储、格式转换等功能。

它由阿里巴巴体验团队倾力打造，设计和前端开发的便捷工具。其中，就有非常多的网友上传的自定义字体，我们可以进行下载并使用。当然，大部分情况下，为了适应大部分网友的查看，网页还是尽量使用常见的字体进行展示，如宋体、微软雅黑等。

## 4. 背景样式

#### 背景

定义元素的背景颜色、图片的展现形式，缩写：

```
background: color img_url repeat attachment position / size;
background: #f00 url(background.jpg) no-repeat fixed 0 0 / 50px 50px;
```

如果不设置其中的某个值，也是允许的，例如：

```
background: #f00;
```

> 小提示：在首页的全屏 banner 中，一般使用 background 实现。

在具体操作之前，我们先来认识一下要学习和使用到的具体知识点，不同的背景操作，需要使用不同的属性知识点，其中属性知识点有：

- 背景颜色 background-color
- 背景图片 background-image
- 背景重复 background-repeat
- 背景定位 background-attachment
- 背景位置 background-position
- 背景大小 background-size
- 定位方式 background-origin
- 背景区域 backgrouind-clip

接下来，我们具体来看上面的这些属性，到底如何使用。

#### 背景颜色 color

含义就是定义背景的颜色，代码如下，你可以在浏览器看一下到底展示了哪种颜色的背景：

```
background-color: #f5f5f5;
```

#### 背景图片 image

使用一个图片，作为页面的背景使用

```
background-image: url(background.jpg); //图片
```

#### 背景重复

repeat 定义背景重复方式，默认值为 repeat 水平和垂直重复。具体见下表，可以实现其他不同的重复方式：

|    值     |         描述         |
| :-------: | :------------------: |
|  repeat   |  垂直和水平方向重复  |
| repeat-x  |     水平方向重复     |
| repeat-y  |     垂直方向重复     |
| no-repeat | 背景图像将仅显示一次 |

比如下面这段代码的意思就是定义背景重复方式，让背景图像仅显示一次：

```
background-repeat: no-repeat;
```

#### 背景定位 attachment

背景定位的意思是指，定义背景图像是否固定或者随着页面的其余部分滚动，可选值为 scroll（默认值）、fixed（固定）：

```
background-attachment: fixed;
```

背景定位一般配合背景图片使用，使背景图展示内容不随着页面的其余部分滚动。

#### 背景位置 position

定义背景图像的起始位置

```
background-position: center;
background-position: 10px 10px;
```

position 是需要两个值进行横纵坐标设置的，如果你仅规定了一个关键词的值，那么第二个值将默认使用 “center” 进行定义。

#### 背景大小 size

定义背景图片的尺寸，可选值为长度、百分数、cover、contain：

- cover，把背景图像扩展至足够大，以使背景图像完全覆盖背景区域，**背景图像的某些部分也许无法显示在背景定位区域中**；
- contain，把图像图像扩展至最大尺寸，以使其宽度和高度完全适应内容区域。

```
background-size: cover;
```

尺寸大小一样需要长宽两个值定义，长度、百分数中，如果只设置一个值，则第二个值会被默认的设置为 “auto”，也就是由浏览器选择合适的值进行展示。

#### 背景定位方式

origin origin 是在 background-position 的基础上进行操作设置的，它规定 background-position 属性相对于什么位置来定位，具体定位方式如下表所示：

|     值      |         描述         |
| :---------: | :------------------: |
| border-box  |  相对于边框盒来定位  |
| padding-box | 相对于内边距框来定位 |
| content-box |  相对于内容框来定位  |

```
background-origin: content-box;
```

如果背景图像的 background-attachment 属性为 “fixed”，则该属性没有效果，实际就是取消了对应的样式操作，因此不会在浏览器中有具体效果展示。

#### 背景区域

clip 定义对背景（图片和背景色）的切割，具体切割方式如下：

|     值      |       描述       |
| :---------: | :--------------: |
| border-box  |  被裁切到边框盒  |
| padding-box | 被裁切到内边距框 |
| content-box |  被裁切到内容框  |

> 注意是裁切。

```css
background-clip: content-box; // 这样的话在 padding的区域将没有背景图片及颜色
```

## 5. 盒模型的概念与应用

#### 什么是盒子模型

CSS 盒模型（Box Model）本质上是一个盒子，它包括边距（margin）、边框（border）、填充（padding），以及内容（content）等一系列内容组成的。

具体的盒子计算方式在不同的浏览器中有所差异，目前有以下两种方式：

- 标准盒模型 - W3C 的标准模型 CSS 中的宽（width） = 内容 （content）的宽
- IE 盒模型 - 低版本 IE 非 H5 声明 CSS 中的宽（width）= 内容（content）的宽+（border + padding）\* 2

其中 IE 浏览器已经基本被市场淘汰，因此，我们更多的还是关注标准盒模型，IE 盒模型只做个简单的了解即可。下面这段代码就是展示了两个盒子模型的具体操作，当你运行代码会发现有两个相同颜色的框显示在了浏览器中：

```
.content-box{
    box-sizing: content-box;
    width: 100px;
    height: 100px;
    padding: 25px;
    border: 25px solid #333;
}

.border-box{
    box-sizing: border-box;
    width: 200px;
    height: 200px;
    padding: 25px;
    border: 25px solid #333;
}
```

以上两个选择器样式中，CSS 设置的宽高不一样，实际显示的大小一样。这就是盒子模型的作用。当然，想要更好的操作盒模型，需要掌握不同的设置属性，属性知识点如下：

- 模型模式 box-sizing
- 显示方式 display
- 外边距 marign
- 内边距 padding
- 宽度 width
- 高度 height

上面展示的内容是在标准盒模型中进行操作的，你可以通过 CSS 中 box-sizing 属性的值为 border-box 来切换到 IE 盒模型的渲染模式，两种盒模型只是计算方式不一样（IE 盒模型中的宽度包括了边框和内边距），具体使用哪一种取决于团队决定。因为 IE 浏览器基本已经被淘汰了，因此，这里只需要做个简单的了解。

了解完盒模型的基本概念，接下来我们看一下如何具体的操作盒模型，进行网页的整体布局操作。

#### margin

marign（外边距），它定义了元素之间的距离。

比如以下的例子就定义了三个元素（container-1、container-2、container-3）的盒模型距离，其中：

- container-1 定义了元素距离下一个元素的外边距为 10px；
- container-2 定 义了元素距离上一个元素的距离为 20px。

实际它们之间的间隔为 20px，这种现象叫作“外边距合并”。

```
<div style="width: 200px;height:50px;background:#ccc;margin-bottom:10px;">
    container-1
</div>
<div style="width: 200px;height:50px;background:#ccc;margin:20px 0;">
    container-2
</div>
<div style="width: 200px;height:50px;background:#ccc;margin-top:20px;">
    container-3
</div>
```

**外边距合并指的是，当两个垂直外边距相遇时，它们将形成一个外边距，合并后的外边距高度等于两个发生合并的外边距高度中的较大者。**

#### border

border 是简写方式，是声明设置所有方向上的边框属性的，如果想控制单个方向上的边框，可以按顺序设置，具体有如下属性：

- border-width 规定边框的宽度；
- border-style 规定边框的样式；
- border-color 规定边框的颜色。

如果不设置其中的某个值，也不会出问题，比如 border:solid #ff0000; 也是允许的。下面是三个 div，我们使用 CSS 来设置具体的边框属性。

```
<div style="display: inline-block;margin-right: 20px;width: 100px;height: 100px;border: 1px solid #e4e4e4;"></div>
<div style="display: inline-block;margin-right: 20px;width: 100px;height: 100px;border: 1px dotted #e4e4e4;"></div>
<div style="display: inline-block;margin-right: 20px;width: 100px;height: 100px;border: 1px dashed #e4e4e4;"></div>
border: 1px solid #e4e4e4;  // 实线框
border: 1px dotted #e4e4e4; // 点状框
border: 1px dashed #e4e4e4; // 虚线框
```

#### padding

padding 是简写方式，声明设置所有内边距属性，可以设置最多 4 个属性值，不同的属性值个数具有不同的含义，具体使用见下面的代码。

```
padding-top: 5px; //上内边距为5px
padding-top: 10px; //上内边距为10px
padding-top: 20px; //上内边距为20px

padding: 10px;      // 上下左右内边距为 10px
padding: 10px 20px; // 上下内边距为 10px，左右内边距为 20px
padding: 10px 20px 0; // 上边距为 10px，左右内边距为 20px，下内边距为 0
padding: 10px 20px 0 5px; // 上边距为 10px，右内边距为 20px，下内边距为 0，左内边距为 10px
```

#### 内容宽高设置

height 、width 属性分别设置盒子的宽度和高度。

```
.content-box{
    width: 60px;
    height: 60px;
    padding: 10px;
    border:10px solid #e4e4e4;
}
```

## 6. 特殊图形的绘制

#### 绘制圆和椭圆

绘制圆和椭圆，需要使用 border-radius 属性定义元素的圆角，可以配合绘制出圆形、椭圆形。当 border-radius 为 50% 时候，圆角为元素本身的一半，如果元素是的宽高比是 1:1，那么元素就会呈现圆形。当元素的宽高比非 1:1 时候，就会呈现出椭圆形。

具体看下面的代码：

- 圆

```
display: inline-block;
height: 200px;
width: 200px;
background: #fff;
border-radius: 50%;
```

- 椭圆

```
display: inline-block;
height: 150px;
width: 200px;
background: #fff;
border-radius: 50%;
```

#### 绘制三角形

要想绘制出三角形，我们需要使用透明和非透明的 border 组合。以尖角朝上的三角形为例子，我们设置宽和高都为 0，然后设置下边框为 20px 黑色，设置左右边框为 10px 透明。

这样设置三角形的高为下边框的宽度 20px，宽度为左右边框的和 20px。

同理大家可以更具算法规则，绘制出不同朝向的三角形及等边三角形，比如我代码中呈现的样子：

```
//向上三角形
width: 0;
height: 0;
border-bottom: 20px solid #fff;
border-left: 10px solid transparent;
border-right: 10px solid transparent;
//向下三角形
width: 0;
height: 0;
border-top: 20px solid #fff;
border-left: 10px solid transparent;
border-right: 10px solid transparent;
//向左三角形
width: 0;
height: 0;
border-top: 10px solid transparent;
border-bottom: 10px solid transparent;
border-right: 20px solid #fff;
//向右三角形
width: 0;
height: 0;
border-top: 10px solid transparent;
border-bottom: 10px solid transparent;
border-left: 20px solid #fff;
```

## 7. CSS 定位

#### 非定位 static

默认值，没有定位，元素出现在正常的流中。一般不会使用到，也没有任何的布局效果。因此作为了解即可。

#### 相对定位 relative

相对（自己）定位的元素，有以下四个关键点：

- 在常规流里面布局
- **相对于自身本应该在的位置偏移**
- 使用 top、bottom、left、right 设置偏移长度
- 流内其他元素当作没偏移一样布局

#### 绝对定位 absolute

相对于非 static 祖先父元素进行定位，同样有以下四个关键点：

- 脱离正常流
- 相对于最近非 static 祖先的 padding box 定位
- 不会对流内元素布局造成影响
- 可以有 margin 但不会折叠

#### 固定定位 fixed

相对于**视口**绝对定位：

- 相对于 Viewport 定位
- 不会随着页面滚动发生变化

#### 自动计算

无论是哪种定位方式，如果不指定 top、left、right、bottom、width、height 的时候，会默认安照 auto 计算，以自身默认的位置为基础机型计算。而非 top:0 、left:0 进行计算。

#### 定位练习

我们可以通过一段 Demo 体验一下绝对定位，只要能够完成绝对定位，其他定位方式就可以自行完成了，基本就是换汤不换药，简单修改参数即可完成操作。

- HTML

```html
<div class="pos-list">
  <div class="pos-item abs">绝对定位 1</div>
  <div class="pos-item abs">绝对定位 2</div>
  <div class="pos-item abs">绝对定位 3</div>
  <div class="pos-item abs">绝对定位 4</div>
  <div class="pos-item fixed">固定定位 5</div>
</div>
```

- CSS

```css
/* 定义容器，且定位相对定位 */
/* 绝对定位的位置是相对于其有相对定位的父元素定位，会一直追寻到 body 元素 */
/* 可以尝试注释或者删除容器中的相对定位，再看看效果 */
.pos-list {
  position: relative;
  margin: 100px auto 0;
  width: 600px;
  height: 600px;
  background: #f1f1f1;
}
/* 定义每个项目 */
.pos-item {
  width: 200px;
  height: 200px;
  border: 5px solid #333;
  background: #666;
}
/* 定义绝对定位 */
.abs {
  position: absolute;
}
/* 定义第 1 个绝对定位项目的位置 */
.abs:nth-child(1) {
  top: 20px;
  left: 20px;
}
/* 定义第 2 个绝对定位项目的位置 */
.abs:nth-child(2) {
  top: 40px;
  left: 40px;
}
/* 定义第 3 个绝对定位项目的位置 */
.abs:nth-child(3) {
  top: 60px;
  left: 60px;
}
/* 定义第 4 个绝对定位项目的位置 */
.abs:nth-child(4) {
  top: 80px;
  left: 80px;
}
/* 定义固定定位项目及位置 */
.fixed {
  position: fixed;
  top: 20px;
  right: 20px;
}
```

## 8. flex 布局

#### Flex 布局是什么

Flex 是 Flexible Box 的缩写，意为“弹性布局”，用来为盒状模型提供最大的灵活性。 任何一个容器都可以指定为 Flex 布局。不过需要注意的是，设置 flex 布局以后，子元素的 float 、clear 、vertical-align 属性将失效。

```
.box{
  display: flex;
}
```

Flex 布局使用起来十分方便，而且兼容性方面也得到了大多数浏览器的兼容支持，可以放心使用。

**1. 兼容性**

IE10 + ／Chrome 21+ ／Opera 12.1+ ／Firefox 22+ ／Safari 6.1+

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/oNqoQTcQLlGchhgzbbWE8X3nq50CaNoORpLfW7L6.png)

**2. 基本概念**

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/2jFXAjnMx3HmwejW5xeeV1AoCz5NVqh5LpgXPveY.png)

- 采用 Flex 布局的元素，成为 Flex 容器（flex container），它的子元素自动变成容器成员，成为项目（flex item）。
- 容器默认存在两根轴：水平的主轴（main axis）和垂直的交叉轴（cross axis）。
- 主轴（默认情况下 x 轴）的开始位置（与边框的交叉点）叫 main start，结束位置叫做 main end。
- 交叉轴（默认情况下 y 轴）的开始位置叫做 cross start，结束位置叫做 cross end。
- 项目默认沿主轴排列。单个项目占据的主轴空间叫做 main size，占据的交叉轴空间叫做 cross size。

其实 Flex 布局使用起来很简单，主要步骤有三个：首先定义 Flex 容器，然后设置容器相关属性，最后再设置项目相关属性（项目属性不一定要设置，依实际情况而定），我们需要记住不同容器属性和项目属性的使用场景（后面会重点介绍容器属性和项目属性的语法），接下来我们通过代码演示下。

#### 使用

1. 定义 Flex 容器

- 任何容器都可以定义为 Flex 布局，包括行内元素。需要添加内核前缀。
- 子元素在容器中水平（默认）摆放

```
.box-container{
 display: flex;
 display: -ms-flex; /* IE10 /
 display: -webkit-flex; / Safari chrome opera */
}
.box-inline-container{
 display: inline-flex;
}
```

1. 设置容器属性（容器属性是重点）

```
flex-direction: row | row-reverse | column | column-reverse;
flex-wrap: nowrap | wrap | wrap-reverse;
flex-flow: <flex-direction> || <flex-wrap>;
justify-content: flex-start | flex-end | center | space-between | space-around;
align-items: flex-start | flex-end | center | baseline | stretch;
align-content: flex-start | flex-end | center | space-between | space-around | stretch;
```

针对上面的容器属性，我们详细展开介绍下：

- flex-direction：排列方向
  - row（默认值）：水平方向 ，起点在左端。
  - row-reverse：水平方向，起点在右端。
  - column：垂直方向，起点在上沿。
  - column-reverse：垂直方向，起点在下沿。
    ![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/ciMr5MzWuoxA3Ryw2r4JmIupvGn9IeslTOCX0IU7.png)
- flex-wrap：默认情况下，项目都排在一条线（又称"轴线"）上。flex-wrap 属性定义，如果一条轴线排不下，如何换行。
  - nowrap（默认值） ：不换行
  - wrap ：换行，第一行在上方
  - wrap-reverse：换行，第一行在下方

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/rtLomLlWfC9fskb8NpzOWXLOeIwlMSEqhFGH4u3u.png)

- flex-flow ：flex-direction + flex-wrap 的简写
  - row nowrap（ 默认值）
- justify-content：主轴对齐方式
  - flex-start（默认值）：左对齐
  - flex-end：右对齐
  - center：居中
  - space-between：两端对齐，项目之间的间隔都相等。
  - space-around：每个项目两侧的间隔相等，所以项目之间的间隔比项目与边框的间隔大一倍。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/vl137oV26XRn1HgU5hlQCguWp2o57aWmOAcdCyNP.png)

- align-items ：叉轴对齐方式
  - stretch（默认值）：如果项目未设置高度或设为 auto，将占满整个容器的高度。
  - flex-start：交叉轴的起点对齐。
  - flex-end：交叉轴的终点对齐。
  - center：交叉轴的中点对齐。
  - baseline: 项目的第一行文字的基线对齐。
    ![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/JJge0n0nbiARWnylvEdSaoAoNv7oqxq8BID0Z1aq.png)
- align-content ：多轴线的对齐方式，一个轴线不起作用
  - stretch（默认值）：轴线占满整个交叉轴。
  - flex-start：与交叉轴的起点对齐。
  - flex-end：与交叉轴的终点对齐。
  - center：与交叉轴的中点对齐。
  - space-between：与交叉轴两端对齐，轴线之间的间隔平均分布。
  - space-around：每根轴线两侧的间隔都相等。所以，轴线之间的间隔比轴线与边框的间隔大一倍。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/t8x7pux9qagWM1Ox4872WlL3640aP5spp61Oq0ai.png)

1. 设置项目属性（项目属性是重点）

```css
order: <integer>;
flex-grow: <number>; /* default 0 /
flex-shrink: <number>; / default 1 /
flex-basis: <length> | auto; / default auto */
flex: none | [ <'flex-grow'> <'flex-shrink'>? || <'flex-basis'> ]
align-self: auto | flex-start | flex-end | center | baseline | stretch;
```

针对上面的项目属性，我们详细展开介绍下。

- order：定义项目的排列顺序
  - 0 （默认值）：越小排列越靠前，可以为负数。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/5CfeRfLiIWUnFWPGWnJXmE5xiji264oMYVGpncrR.png)

- flex-grow：定义项目的放大比例
  - 0（默认值）：如果存在剩余空间，也不放大。
  - 1 ：按 1 比例等分空间。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/F3SJv1CWseoNE3v3CYsunaSfR6hx7YblxPjADYbn.png)

- flex-shrink：定义了项目的缩小比例
  - 1（默认值）：当空间不足时，都按比例缩小。
  - 0 ： 如果一个项目的 flex-shrink 属性为 0，其他项目都为 1，则空间不足时，前者不缩小。
    ![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/DRBYTgKQW45traDzwugMwyfBj2VJXJ7wTsLvgW2I.png)
- flex-basis：定义了在分配多余空间之前，项目占据的主轴空间。浏览器根据这个属性，计算主轴是否有多余空间。它的默认值为 auto，即项目的本来大小。它可以设为跟 width 或 height 属性一样的值（比如 350px），则项目将占据固定空间。
  - auto（默认值）：项目本来大小。
- flex ： flex-grow, flex-shrink 和 flex-basis 的简写，后两个属性可选。
  - 0 1 auto （默认值）
  - auto ：1 1 auto
  - none：0 0 auto
- align-self：允许单个项目有与其他项目不一样的对齐方式，可覆盖 align-items 属性。默认值为 auto，表示继承父元素的 align-items 属性，如果没有父元素，则等同于 stretch。该属性可能取 6 个值，除了 auto，其他都与 align-items 属性完全一致。
  - auto（默认值）： 表示继承父元素的 align-items 属性

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0220/admin/BSScIYT3mOFCuPgHMtHlzGuANG2wFH5aISnatsEW.png)

# CSS 3D

这里强调一下 transform-style 默认值是 flat：表示子元素不保留其 3D 位置，而值 preserve-3d 表示保留其子元素 3D 位置。这也就意味着想要实现 3D 效果需要设置 transform-style 为 preserve-3d，需要记住该知识点。

***transform 中 rotateY rotateX rotate 等参数*不同设置的顺序呈现效果是不一样的**

# Javascript

## 1. JS 介绍

#### 什么是 JS

- JavaScript 一种直译式的、基于对象 (Object) 和事件驱动(EventDriven)的脚本语言，是一种动态、弱类型的语言
- Javascript 的运行环境或者说解释器被称为 JavaScript 引擎，为浏览器的一部分 (比如 Chrome 的 V8 引擎)
- JavaScript 是广泛用于客户端的脚本语言，最早在 HTML 网页上使用，用来给 HTML 网页增加动态特效，实现动态交互，美化页面的功能
- 然而现在 JavaScript 也可被用于网络服务器,如 Node.js。
- JavaScript 也通常简称为 JS

#### JS 基本特性

- 脚本语言:不同于 C、C++等语言先编译后执行，JavaScript 是在程序运行过程中逐行进行执行的
- 基于对象:可以创建对象,也可以使用现有对象
- 简单性:变量类型简单、数据类型非严格要求
- 动态性:事件驱动，不需要经过 Web 服务器就可以做出响应
- 跨平台性:不受操作系统限制,仅需要浏览器的支持

#### JS 主要组成

- 浏览器对象模型 BOM
- 文档对象模型 DOM
- 核心 ECMAScript

#### JS 常见用途

- 嵌入动态文本于 HTML 页面
- 对浏览器事件做出响应
- 读写 HTML 元素
- 在数据被提交到服务器之前**验证数据**
- 检测访客的浏览器信息
- 控制 cookies，包括创建和修改等

#### 示例

![image-20230824153952392](/Users/rowan/Library/Application Support/typora-user-images/image-20230824153952392.png)

## 2. JS 基本类型

#### 类型

类型是值的内部特征，它定义了值的行为，以使其区别于其他值，JavaScript 有七种内置的值类型：

**undefined（未定义）、boolean（布尔值）、string（字符串）、number（数字）、object（对象）、null（空值）、symbol（符号，ES6 新增）**。

#### typeof

我们可以用 typeof 运算符来查看值的类型，它返回的是类型字符串值，但七种类型并不是一一对应，特殊值 null 会被认为是一个空的对象引用。

```js
typeof undefined === "undefined";
typeof true === "boolean";
typeof 42 === "number";
typeof "42" === "string";
typeof { lift: 42 } === "object";
typeof Symbol() === "symbol";
typeof null === "object";
```

可以用以下方法判断 null 类型：

```js
var a = null;
!a && typeof a === "object";
```

#### Boolean

布尔值指代真或假、开或关、是或否，只有 2 个值，保留字 true 和 false。在 ECMA 中所有类型的值都有与这两个 Boolean 值等价的值，可以通过转换函数 Boolean()来使用。

| 数据类型  | 转为 true 的值 | 转为 false 的值 |
| :-------: | :------------: | :-------------: |
|  Bollean  |      TRUE      |      FALSE      |
|  String   |   非空字符串   | “”（空字符串）  |
|  Number   |   非零数字值   |    0 和 NaN     |
|  Object   |    任何对象    |      null       |
| undefined |      n/a       |    undefined    |

```js
var message = "Hello word";
var messageAsBollean = Bollean(message);
```

在流程控制语句中会自动执行相应的 Boolean 转换。

```js
var message = "Hello word";
if (message) {
  alert("Value is true");
}
```

#### undefined 与 null

特殊值 undefined 与 null 类型只有一个值，即其特殊值本身。它们各自表达其自身的含义不包含任何信息，未定义和空对象指针。

##### undefined

在使用 var 声明变量但未对其加以初始化时，这个变量的值就是 undefined。例如：

```js
var message;
console.log(message === undefined); //true
```

在很多操作中，因为每个操作都必须返回一个值，而这个值没有定义返回值的时候，那么就是默认的 undefined。例如：

```
function conl(a) {
    console.log(a)
}
```

在获取空对象的属性中，如果属性已经定义，会获取到返回的值，否则会返回 undefined。例如：

```
var obj = {
    attr1:'attr1'
}

obj.attr1 // attr1
obj.attr2 // undefined
```

这个在以后会经常用到，在遍历时判断是否有数据展现页面的结构及类型。

##### null

从逻辑角度上来看，null 值表示一个空对象指针。所以，如果定义变量准备在将来用保存对象，那么最好将该变量初始化为 null 而不是其他值。实际上，undefined 值是派生自 null 值，因此在 ECMA-262 规定对它们的相等性测试要返回 true。

```
null == undefined //true
```

尽管 undefined 和 null 有这样的关系，但是它们的用途完全不同。如前所诉，**无论在什么情况下都没有必要把一个变量的值显式地设置为 undefined**，而只要一再保存对象变量还没真正保存对象，就应该明确地让变量保存值为 null 值。

#### string

字符串是存储字符（比如 “James”）的变量，字符串可以是引号中的任意文本，我们可以使用单引号或双引号：

```
var carname="Volvo XC60";
var carname='Volvo XC60';
```

你可以在字符串中使用引号，只要不匹配包围字符串的引号即可：

```js
var answer = "It's alright";
var answer = "He is called 'Johnny'";
var answer = 'He is called "Johnny"';
```

#### number

JavaScript 只有一种数字类型，数字可以带小数点，也可以不带：

```
var x1=34.00;     //使用小数点来写
var x2=34;        //不使用小数点来写
```

极大或极小的数字可以通过科学（指数）计数法来书写：

```
var y=123e5;     // 12300000
var z=123e-5;    // 0.00123
```

#### symbol

“Symbol” 值表示唯一的标识符，可以使用 Symbol() 来创建这种类型的值：

```
// id 是 symbol 的一个实例化对象
let id = Symbol();
```

创建时，我们可以给 Symbol 一个描述（也称为 Symbol 名），这在代码调试时非常有用：

```
// id 是描述为 "id" 的 Symbol
let id = Symbol("id");
```

Symbol 保证是唯一的。即使我们创建了许多具有相同描述的 Symbol，它们的值也是不同。描述只是一个标签，不影响任何东西。比如，这里有两个描述相同的 Symbol （它们不相等）：

```js
let id1 = Symbol("id");
let id2 = Symbol("id");
alert(id1 == id2); // false
```

#### object

对象由花括号分隔。在括号内部，对象的属性以名称和值对的形式 (name : value) 来定义。属性由逗号分隔：

```
var person={firstname:"John", lastname:"Doe", id:5566};
```

上面例子中的对象 (person) 有三个属性：firstname、lastname 以及 id。空格和折行无关紧要，声明可横跨多行：

```
var person={
 firstname : "John",
 lastname : "Doe",
 id : 1122
};
```

对象属性有两种寻址方式：

```
name=person.lastname;
name=person["lastname"];
```

## 3. JS 基本语法

#### 变量声明

##### var、let、const

在 ES5 的时候 我们只能通过 var 声明变量，由于没有常量的声明概念，所以我们会用全大写来代表这个变量是一个常量。例如：

```
var variable = 'Variable';
var CONSTANT = 'Constant';
```

在 ES6 之后，我们可以分别通过 let 和 const 声明变量和常量。例如：

```
let   variable = 'Variable';
const CONSTANT = 'Constant';
```

> 这里有两个注意点：变量可重复赋值，常量不可，定义常量时必须制定一个值；变量在使用前，请先申明。

#### 作用域

执行环境定义了变量对象有权访问其他的数据，每个执行环境都有一个与之关联的变量对象，环境定义的所有变量和函数都保存在这个对象中，解析器在处理数据时会在后台使用到它。

当代码在一个环境中执行时，会创建变量对象的一个作用域链，保证对执行环境有权访问的所有变量和函数的有序访问。作用域链中的下一个变量对象来自包含环境，再下一个变量对象则来自下一个包含环境，全局执行环境的变量对象始终都是作用域链中的最后一个对象。

比较简单的说明就是，当前变量在什么情况下能起作用。

- 全局作用域

全局作用域是最外层的一个执行环境，所有地方都可以引用到。一般在最外层定义（推荐使用），及所有没有 var 直接赋值的变量都属于全局变量（不推荐使用）。

```
var global = 100;

global_2 = 100;
```

- 函数作用域

每个函数都有自己的执行环境，当执行流进入一个函数时，函数的环境就会被推入一个环境栈中，当函数执行完毕的时候栈从环境中弹出，把所有权返回给执行环境。函数可以当作值来传递，函数内部，可以访问外部函数的作用域，称之为闭包。

```
function funtest(){
    var funstr = 'test';
}
```

- 块级作用域

ECMAScript 6(简称 ES6)中新增了块级作用域。块作用域由 { } 包括，if 语句和 for 语句里面的 { } 也属于块作用域。let 和 const 的声明的变量就仅在块级别作用域生效。

```
if(true){
    let tmp = 123;
}
```

1. var 定义的变量，没有块的概念，可以跨块访问, 不能跨函数访问。
2. let 定义的变量，只能在块作用域里访问，不能跨块访问，也不能跨函数访问。
3. const 用来定义常量，使用时必须初始化(即必须赋值)，只能在块作用域里访问，而且不能修改。
4. 同一个变量只能使用一种方式声明，不然会报错

#### 运行符号

- 布尔操作符（ && 、|| 、!）

```
var bool_1 = true && false; // false
var bool_2 = true || false; // true
var bool_3 = !true;         // false
var bool_4 = !!NaN;         // false
```

- 加减乘除运算符（ +、-、 \* 、 / 、% ）

```
var plus       = 10 + 1; // 11
var minus      = 10 - 1; // 9
var multiplied = 10 * 2; // 20
var divided    = 10 / 2; // 5
var remainder  = 10 % 2; // 0
```

- 关系运算符 ( > 、< )

```
var greater = 5 > 3; // true
var less    = 5 < 3; // false
```

- 相等运算符（ == 、 === ）

```
var equal     = ( 10 == '10'); // true
var congruent = ( 10 === '10'); // false
```

- 条件操作符

```
var ifstr = true ? 'ok' : 'no'; // ok
```

- 赋值操作符

```
var num = 10;
// num = num + 10;
num += 10; // 20
```

- 递增递减操作符 ( ++ )

```
var num = 10;
num ++; // 10
++ num; // 12
```

#### 条件判断语句

- if

```
var tmp = 12;
if(tmp > 10){
    console.log(tmp + ' > 12');
}else{
    console.log(tmp + ' < 12');
}
```

- switch

如果超过 4 个及以上的多重判断，建议用 switch 语法进行判断。

```
var tmp = 12;
switch (tmp) {
    case 12:
        tmp = tmp * tmp;
        break;
    case 13:
        tmp = tmp + tmp;
        break;
    default:
        tmp = tmp / tmp;
}
console.log(tmp)
```

#### 循环语句

- for

for 语句也是前测试循环语句，但它具备在执行循环前初始化变量和定义循环后要执行的代码能力。

```
var count = 0;

for (var i = 0;i < 10; i++ ) {
    count = count + i;
}
console.log(count);
```

以上代码定义变量 i 的初始值为 0。只有当条件表达式（ i < 10 ) 返回 true 的情况下才会进入 for 循环。如果执行了循环体中的代码，则会对循环后的表达式 （ i ++ ）求值，即递增 i 的值。

- for-in

for-in 语句是一种精准的迭代语句，可以用来枚举对象属性。

```
var obj = { a: 1, b: 2 };

for( var key in obj){
    console.log(key,obj[key]);
}
```

## 4. JS 函数

#### 基本构成

- 创建 function

```js
function funName(){ ... }      // 函数声明（开发插件时、函数需要全局调用时使用）
var fun = function(){ ... }    // 函数表达式(推荐)
var sum = new Function('a', 'b', 'return a + b'); // Function 构造函数
```

- 参数 arguments

可以通过，参数名 和 arguments(参数对象) 获取到函数调用时传递过来的值。

```js
var fun = function (a, b, c) {
  console.log(arguments[0], a);
  console.log(arguments[1], b);
  console.log(arguments[2], c);
};
fun("a", "b", "c");
```

- 返回值 return

函数不指定返回值默认返回 undefined

```js
var fun = function (a, b) {
  return a + b;
};
var result = fun(2, 3); // 5
```

#### 全局函数

- URI 编码解码

```
var uri = 'https://www.aitschool.com?hmsr=test';
encodeURI(uri); // "https://www.aitschool.com?hmsr=test"
encodeURIComponent(uri); // "https%3A%2F%2Fwww.aitschool.com%3Fhmsr%3Dtest"
```

其中，encodeURI 不会对本身属于 URI 的特殊字符进行编码，例如冒号、斜杠、问号和井号。而 encodeURIComponent 则会对它发现的任何非标准字符进行编码。和两个方法进行对应的解码方法分别为 decodeURI 和 decodeURIComponent。

```
var uri = 'https%3A%2F%2Fwww.aitschool.com%3Fhmsr%3Dtest';
decodeURIComponent(uri); // "https://www.aitschool.com?hmsr=test"
```

一般情况下常用的是 encodeURIComponent 和 decodeURIComponent 对查询字符串参数进行编码，而不是基础 URI 进行。

- 定时器

setTimeout() 方法用于在指定的毫秒数后调用函数或计算表达式。setInterval( ) 方法可按照指定的周期（以毫秒计）来调用函数或计算表达式。setInterval( ) 方法会不停地调用函数，直到 clearInterval( ) 被调用或窗口被关闭。由 setInterval( ) 返回的 ID 值可用作 clearInterval( ) 方法的参数。

```
- setTimeout (延迟执行)
- setInterval （定时执行）
var count = 0;
var intervalID = setInterval(function(){
    count ++;
    console.log(count);
},1000);

setTimeout(function(){
    clearInterval(intervalID);
},10000)
```

## 5. 内置对象

#### Date

```
var date = new Date(); // 返回当日的日期和时间
date.getDay();         // 返回一周中的第几天(0-6)
date.getFullYear();    // 返回完整的4位年份数
date.getMonth();       // 返回月份数(0-11)
date.getDate();        // 返回日(1-31)
date.getHours();       // 返回小时数(0-23)
```

#### Math

Math 对象保存数学公式和信息，常用的有：

- Math.PI ( π 的值 )
- Math.ceil (向上舍入)
- Math.floor (向下舍入)
- Math.round (四舍五入)
- Math.random (返回大于等于 0 小于 1 的随机数)

```
Math.PI; //3.141592653589793
Math.ceil(4.3); // 5
Math.floor(4.6); // 4
Math.round(4.5); // 5
Math.random();  // 0.5892502788505454
```

#### Array

Array 对象用于在变量中存储多个值：

```
var arr = ["cba", "nba", "cuba"];
```

第一个数组元素的索引值为 0，第二个索引值为 1，以此类推。创建一个数组，有以下三种方法（下面的代码定义了一个名为 myCars 的数组对象）。

第一种常规方式：

```
var myCars=new Array();
myCars[0]="Saab";
myCars[1]="Volvo";
myCars[2]="BMW";
```

第二种简洁方式：

```
var myCars=new Array("Saab","Volvo","BMW");
```

第三种字面：

```
var myCars=["Saab","Volvo","BMW"];
```

- 访问数组

通过指定数组名以及索引号码，你可以访问某个特定的元素（以下实例可以访问 myCars 数组的第一个值）。

```
var name=myCars[0];
```

以下实例修改了数组 myCars 的第一个元素：

```
myCars[0]="Opel";
```

- 数组的方法和属性

使用数组对象预定义属性和方法：

```
var x=myCars.length;            // myCars 中元素的数量
var y=myCars.indexOf("Volvo");  // "Volvo" 值的索引值
var arr = [1, 2, 3];
arr.toString();                 // "1,2,3" toString方法返回数组的字符串形式
```

#### String

String 对象是用于存储字符串的全局对象，字符串可以是双引号或单引号内的任何文本：

```
var msg = "Hello world";
var msg = 'Hello world';
```

与某些其他语言不同，JavaScript 在单引号和双引号之间没有区别，JavaScript 字符串的索引为零：字符串的第一个元素位于索引 0，第二个元素为 1，依此类推。

#### Number

使用 Number 对象可以处理数字，JavaScript 只有一种数字数据类型，并且不能区分整数和浮点值。

数字可以带或不带小数：

```
var a = 3.14;     // 带小数的数字
var b = 12;       // 不带小数的数字
```

可以使用科学记数法来写特大号或小号：

```
var a = 1e5;      // 100000
var b = 1e-1;     // 0.1
var c = 1.23e9;   // 1230000000
```

#### Boolean

Boolean（布尔）对象用于将非布尔值转换为布尔值（true 或者 false）。

- 创建 Boolean 对象

Boolean 对象代表两个值：true 或者 false，下面的代码定义了一个名为 myBoolean 的布尔对象：

```
var myBoolean=new Boolean();
```

如果布尔对象无初始值或者其值为：

- 0
- -0
- null
- “”
- false
- undefined
- NaN

那么对象的值为 false。否则，其值为 true（即使当变量值为字符串 “false” 时）！

#### RegExp

RegExp 对象

正则表达式是描述字符模式的对象，正则表达式用于对字符串模式匹配及检索替换，是对字符串执行模式匹配的强大工具。

语法

```
var patt=new RegExp(pattern,modifiers);
// 或者更简单的方式:
var patt=/pattern/modifiers;
```

- pattern（模式） 描述了表达式的模式
- modifiers(修饰符) 用于指定全局匹配、区分大小写的匹配和多行匹配，常见的修饰符如下：

| 修饰符 |                          描述                          |
| :----: | :----------------------------------------------------: |
|   i    |                执行对大小写不敏感的匹配                |
|   g    | 执行全局匹配（查找所有匹配而非在找到第一个匹配后停止） |
|   m    |                      执行多行匹配                      |

# 雪碧图

## 1. 在导航中使用字体图标

```
<div class="wrapper">
  <header>
    <div class="navbar-collapse">
	  <a href="#" class="navbar-brand">雪碧精灵</a>
	  <nav>
	    <ul>
		  <li>雪碧图</li>
		  <li>SVG图片</li>
		  <li>字体图标</li>
		  <li>字体单位</li>
		</ul>
	  </nav>
	</div>
  </header>
 </div>
```

在这里我们使用了 header 来做页面的头部，nav 标签完成导航，无序列表完成导航菜单内容。

接下来完成基本的样式编写

```css
body,
dl,
dt,
dd,
ul,
ol,
li,
h1,
h2,
h3,
h4,
h5,
h6,
form,
fieldset,
legend,
input,
button,
textarea,
p,
th,
td,
figure,
font,
a {
  margin: 0;
  padding: 0;
  font: 12px/1.5 "microsoft yahei";
  text-decoration: none;
  box-sizing: border-box;
  list-style: none;
}
body {
  background: #1fa67a;
}
header {
  height: 40px;
  background: #1fa67a;
  border-bottom: 1px solid #1b926c;
}
header .navbar-collapse {
  width: 1000px;
  margin: 0 auto;
}
header .navbar-brand {
  color: #fff;
  float: left;
  padding: 8px 15px;
  font-size: 16px;
}

header .navbar-brand .fa-universal-access {
  font-size: 25px;
  margin-right: 5px;
  float: left;
}

header nav {
  float: left;
}
header nav > ul > li {
  float: left;
  color: #fff;
  line-height: 40px;
  padding: 0px 20px;
  font-size: 12px;
}
header nav > ul > li:hover {
  background: #1b926c;
  cursor: pointer;
}
```

基础样式很简单不做讲解，我们先来预览下效果：

![img](https://one-assets.jiker.com/simditor/2019/1218/8NpWYat0pmGcxD3t4TYhMkXbnAiBnmbla305gaXK.png)

只是一个普通的导航，那么接下来我们给头部加上 logo, 给每个导航菜单加上 icon。

首先我们来看下图标字体的使用方式，找一个字体图标网站，比如：

- http://fontawesome.dashgame.com/

**第一步：下载**

官网介绍了使用字体的多种方式，我们采用直角下载引入的方式来使用。

首先点击官网的立即下载，下载资源包，并解压到我们项目的 css 文件夹下面，并将解压后的文件命名为 font-awesome。

**第二步：引入**

```
<link rel="stylesheet" href="css/font-awesome/css/font-awesome.min.css" />
```

我们将 awesome.min.css 引入到我们的页面中来。

**第三步：使用字体图标**

使用方式可以参考官网的介绍，在这里不做讲解，我们修改导航代码加入字体图标：

```
<!-- header -->
<header>
	<div class="navbar-collapse">
		<a href="#" class="navbar-brand"><i class="fa fa-universal-access" aria-hidden="true"></i>雪碧精灵</a>
		<nav>
			<ul>
				<li><span class="fa-stack fa-lg">
						<i class="fa fa-square-o fa-stack-2x"></i>
						<i class="fa fa-twitter fa-stack-1x"></i>
					</span>雪碧图
				</li>
				<li><span class="fa-stack fa-lg">
						<i class="fa fa-square-o fa-stack-2x"></i>
						<i class="fa fa-apple fa-stack-1x"></i>
					</span>SVG图片</li>
				<li><span class="fa-stack fa-lg">
						<i class="fa fa-square-o fa-stack-2x"></i>
						<i class="fa fa-android fa-stack-1x"></i>
					</span>字体图标</li>
				<li><span class="fa-stack fa-lg">
						<i class="fa fa-square-o fa-stack-2x"></i>
						<i class="fa fa-github fa-stack-1x"></i>
					</span>字体单位</li>
			</ul>
		</nav>
	</div>
</header>
<!-- end header -->
```

我们再来预览页面：

![img](https://one-assets.jiker.com/simditor/2019/1218/hOaeJ7X6LMS6iIxsGf8VLztp3SJVbakwNi2Bvquo.png)

我们要的 logo 和导航的 icon 出现了。

![img](https://one-assets.jiker.com/simditor/2019/1218/wyEm5ERJ9ZYm6G6ErC70CLdxKvdC6mPSlcUvpVFL.png)

打开浏览器的调试工具我们发现字体图标是用：before 伪类的方式来实现的。

## 2. SVG 完成燃烧字体

先完成我们的页面布局，为我们的燃烧字体和后续要完成的龙留出位置。

```
<div class="content">
	<div class="showbox">
		<div class="svgbox"></div>
		<div id="dragon"></div>
	</div>
</div>
```

增加样式：

```
.showbox{
	width:1000px;
	margin: 0 auto;
	padding:40px;
	color: #fff;
	overflow: hidden;

}
.svgbox{
	width:600px;
	float: left;
}
#dragon {
	width:400px;
	float: left;
}
```

在向 svgbox 里加入 SVG 的时候我们先来学习一下 SVG。

概述：

> SVG 是一种基于 XML 语法的图像格式，全称是可缩放矢量图（Scalable Vector Graphics）。其他图像格式都是基于像素处理的，SVG 则是属于对图像的形状描述，所以它本质上是文本文件，体积较小，且不管放大多少倍都不会失真

优势：

> 与其他图像格式相比（比如 JPEG 和 GIF），使用 SVG 的优势在于：
> SVG 图像可通过文本编辑器来创建和修改；
> SVG 图像可被搜索、索引、脚本化或压缩；
> SVG 是可伸缩的；
> SVG 图像可在任何的分辨率下被高质量地打印；
> SVG 可在图像质量不下降的情况下被放大；

浏览器支持情况：

![img](https://one-assets.jiker.com/simditor/2019/1218/39fUTIEjwnobczqdGCb2RcBsFquMZkoVkLnqtoL8.png)

具体详细的使用方式可以参考 [SVG 参考手册](http://www.w3school.com.cn/svg/svg_reference.asp)。

我们可以找到大量的 SVG 基础教程，所以在这里我们不会再从基础课程讲起，我会把代码先贴出来然后添加详细注释：

```html
<svg
  width="100%"
  height="100%"
  viewBox="0 0 1000 300"
  version="1.1"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <path
      id="MyPath"
      d="M 100 200 
C 200 100 300   0 400 100
C 500 200 600 300 700 200
C 800 100 900 100 900 100"
    />
  </defs>
  <pattern
    id="p-fire"
    viewBox="30 100 186 200"
    patternUnits="userSpaceOnUse"
    width="216"
    height="200"
    x="-70"
    y="35"
  >
    <image xlink:href="img/fire.gif" width="256" height="300"></image>
  </pattern>
  <text font-family="Verdana">
    <textPath xlink:href="#MyPath" class="text">I love css sprites</textPath>
  </text>
</svg>
```

代码讲解：

```
svg width="100%" height="100%"
```

设置 SVG 画布的宽度和高度为 100%，在 SVG 中支持的长度单位有：em、ex、pt、px、pc、cm、mm、in 和百分比值。

```
viewBox="0 0 1000 300"
```

viewBox 是 SVG “真正”的坐标系统，viewBox 是用于在画布上绘制 SVG 图形的坐标系统。这个坐标系统可以比 viewport 大，也可以比 viewport 小，并且它可以在 viewport 中完全可见或部分可见。这里我们设置了以左上角为起点，宽度为 1000 高度为 300。 默认为像素(px)。

```
version="1.1"

 \#版本号

xmlns="<http://www.w3.org/2000/svg>"
```

\#标头 必须项

```
<defs>
```

`<defs>`元素用于预定义一个元素使其能够在 SVG 图像中重复使用

```
<path id="MyPath" d="M 100 200

C 200 100 300 0 400 100

C 500 200 600 300 700 200

C 800 100 900 100 900 100">
```

path 元素是用来定义形状的通用元素。所有的基本形状都可以用 path 元素来创建。在这里我们使用 path 绘制出了曲线，其中 M 表示位于绝对位置 x=100, y= 200，C 表示绘制曲线。

```
</defs>
	<pattern id="p-fire" viewBox="30 100 186 200"
```

`<pattern>`**使用准备好的图片对一个对象进行填充**，这里我们将使用准备好的火焰的图片对文字对象进行填充，https://developer.mozilla.org/zh-CN/docs/Web/SVG/Element/pattern。

```
patternUnits="userSpaceOnUse" width="216" height="200" x="-70" y="35"
```

- `userSpaceOnUse`：x、y、width 和 height 表示的值都是当前用户坐标系统的值，这些值没有缩放，userSpaceOnUse 不会对 pattern 的单位进行缩放。
- userSpaceOnUse：使用百分比配置
- objectBoundingBox：使用宽高值配置

```
<image xlink:href="img/fire.gif" width="256" height="300"></image>
```

引入一张图片，`xlink:href` 规定图片的路径，并定义图片的宽高。

```
pattern;
text font-family="Verdana";
textPath xlink:href="#MyPath"
class="text";
I love css sprites
/textPath;
/text;
```

文本路径`<textPath>`作用就是放在`<text>`标记内部引用预定义的 ，引用时，我们需要使用`xlink:href`属性指明需要引用的路径的 ID。在 SVG 里，处理能沿直线方向写文字外，还能够使用先定义一条路径，让文字沿着定义好的路径排列，在这里我们引用了 id=”MyPath“的路径。

```
</svg>
```

将 SVG 代码放在`<div class="svgbox"></div>`中，顺便给我们的 text 定义一下样式，然后预览。

```
.text{
    fill:url("#p-fire"); /*fill填满，铺满*/
    stroke:#330000;  /*文本轮廓的线条颜色*/
    stroke-width:1; /*文本轮廓的厚度，线条宽度*/
    stroke-opacity: .5;  /*轮廓透明度*/
    font-size:10em;
    font-weight:600;
}
```

预览效果图：

![img](https://one-assets.jiker.com/simditor/2019/1218/YC37rUDhMxbUD1xnsLZNK9LNcen0JLDSK27cD1J4.png)

SVG 在线编辑器：https://c.runoob.com/more/svgeditor/

完成了火焰文字我们继续来使用服务器字体完成我们另一个任务。

## 3. 使用服务器字体完成特殊字体

在 svgbox 中，SVG 标签之后添加

```
<p>使用<span class="black">css sprites</span>拼成一只完整的龙，并了解这样做有什么好处？</p>
<p>学习<span class="black">SVG</span>的使用，思考<span class="black">SVG</span>的作用？</p>
```

接下来我们就是给 span 标签中的字体使用特殊字体来展示。

首先我们可以去下载一些自己喜欢的字体：https://www.dafont.com/

并存在才项目的文件夹下，在本实例中我们直接放在了 css 文件夹中。然后在 css 文件中配置服务器字体：

```
@font-face {
	font-family:myfont;
	src: url("3D.woff")format("opentype");
}
```

在这里我们给服务器字体命名为：myfont， 使用 src 进行引入，format 的作用是进行浏览器识别。不同后缀的字体识别的格式也不一样。一般有以下几种——truetype、opentype、truetype-aat、embedded-opentype、svg 等。

简书上有一个篇文章进行了详细介绍，由于篇幅有限我们不做太多讲解了。

> CSS3 @font-face 属性:https://www.jianshu.com/p/c0301e632a01

定义好字体之后我们就可以进行使用了

```css
.svgbox p {
  font-family: myfont;
  margin-top: 15px;
  margin-bottom: 15px;
  font-size: 30px;
  line-height: 1.3;
  font-weight: lighter;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.15);
}
.svgbox p span {
  font-size: 50px;
  padding: 0px 10px;
}
```

正如使用普通的字体一般，接下来我们在浏览器中查看效果：

![img](https://one-assets.jiker.com/simditor/2019/1218/7nzhFz7QPP9JQeaPzsW77V6PRlCY2anU0bqUYZAg.png)

## 4. 使用雪碧图完成龙的拼接

在项目里我们提供了一条龙的各个部件，并且集和在了一张图上，大家需要通过 background 背景定位的方式把龙组合成一整条龙，

龙的图片比较大，可以先组合好以后通过缩放的方式，将龙缩小到合适的尺寸，来使用。

本案例主要在于介绍雪碧图的使用方式。

思考：

- 雪碧图的优点有哪些？为什么要使用它。
- 雪碧图的缺点有哪些？

相信这写在网络上可以找到很多答案，不过我们还是要知行合一，接下来我将介绍雪碧图的使用。

在开始讲解之前我们来看一个使用雪碧图的实际案例：

TAPD 的官网：https://www.tapd.cn/official/index

![img](https://one-assets.jiker.com/simditor/2019/1218/eeZYCwi7zXI9dSu2j0awVurAlIxkIl67JDyFySS8.png)

雪碧图来完成的图片和 icon：https://www.tapd.cn/sprite/official.sprite+1555295717988.png

![img](https://one-assets.jiker.com/simditor/2019/1218/9Lygt5mVlqlHCO6pbonEG6ZBXH8f2uWzqUDo2xwl.png)

实现原理：

通过 background-posion 控制一个容器的可视范围，在范围内进行背景图片定位。

雪碧图的制作：

1. 通过 photoshop 进行拼接
2. 使用 sprite 工具自动生成，如：
   CssGaga https://www.99css.com/cssgaga/ 不过只支持 Windows 系统。

接下来我们来看下我们龙的实现方式：

![img](https://one-assets.jiker.com/simditor/2019/1218/tE2oJ7ahX5nN1MQinmyhRgQ4hSUu4UUYfwZPlTQc.png)

红色的方框都是 div 通过背景定位来显示龙的各个部位，然后通过该 `position:absolute` 定位来实现拼接。

首先我看看下龙的 HTML 结构

```html
<div id="dragon">
  <div class="head-box">
    <div class="head"></div>
    <div class="eyeL"></div>
    <div class="eyeR"></div>
    <div class="beardL"></div>
    <div class="beardR"></div>
    <div class="hair"></div>
  </div>

  <div class="body-box">
    <div class="body"></div>
    <div class="clothes"></div>

    <div class="armL-box">
      <div class="armUpperL"></div>
      <div class="armL"></div>
      <div class="handL"></div>
    </div>

    <div class="armR-box">
      <div class="armUpperR"></div>
      <div class="armR"></div>
      <div class="handR"></div>
    </div>

    <div class="legL"></div>
    <div class="legR"></div>
  </div>
  <div class="tail-box">
    <div class="tail"></div>
    <div class="tailTip"></div>
  </div>
</div>
```

我们把头部、身体、衣服、胳膊、腿、尾部拼凑在一起。

接下来我们来看下 CSS 的实现：

```css
#dragon {
  position: relative;
  margin: 0px auto;
}
#dragon div {
  background: url(../img/texture.png);
  position: absolute;
  z-index: 22;
}
#dragon .head-box {
  position: absolute;
  left: 450px;
  margin-left: -170px;
}
#dragon .head-box .head {
  background-position: 0 0;
  z-index: 22;
  width: 340px;
  height: 394px;
}
#dragon .head-box .eyeL {
  width: 28px;
  height: 46px;
  background-position: -459px -961px;
  left: 65px;
  top: 150px;
  position: absolute;
  z-index: 22;
  animation: eyeL 1s infinite;
}
#dragon .head-box .eyeR {
  width: 37px;
  height: 58px;
  background-position: -420px -961px;
  left: 140px;
  top: 150px;
  animation: eyeR 1s infinite;
}
#dragon .head .beardL {
  width: 119px;
  height: 36px;
  left: -80px;
  top: 283px;
  background-position: -237px -955px;
}
#dragon .head .beardR {
  width: 136px;
  height: 36px;
  left: 120px;
  top: 270px;
  background-position: -99px -955px;
}

#dragon .hair {
  width: 124px;
  height: 282px;
  left: 200px;
  top: 85px;
  z-index: 18;
  background-position: -443px -677px;
}
#dragon .body-box {
  width: 235px;
  height: 347px;
  top: 300px;
  left: 340px;
  z-index: 18;
  background: none;
}
#dragon .body-box .body {
  width: 235px;
  height: 347px;
  background-position: -1px -397px;
}
#dragon .body-box .armUpperL {
  width: 112px;
  height: 86px;
  top: 100px;
  left: -80px;
  z-index: -15;
  background-position: -340px -234px;
}
#dragon .body-box .armL-box {
  z-index: 16;
}
#dragon .body-box .armL-box .armL {
  width: 48px;
  height: 80px;
  z-index: 17;
  top: 115px;
  left: -120px;

  background-position: -373px -859px;
}
#dragon .body-box .armL-box .handL {
  width: 96px;
  height: 78px;
  z-index: 17;
  top: 55px;
  left: -200px;
  background-position: -1px -922px;
}
#dragon .body-box .armR-box {
}
#dragon .body-box .armUpperR {
  width: 160px;
  height: 94px;
  z-index: 23;
  left: 110px;
  top: 55px;
  background-position: -211px -859px;
}

#dragon .body-box .armR-box .armR {
  width: 45px;
  height: 77px;
  background-position: -373px -941px;
  left: 230px;
  top: 90px;
  z-index: 23;
}
#dragon .body-box .armR-box .handR {
  width: 98px;
  height: 58px;
  background-position: -340px -322px;
  z-index: 24;
  left: 200px;
  top: 160px;
}
#dragon .clothes {
  left: -35px;
  top: 80px;
  width: 208px;
  height: 174px;
  background-position: -1px -746px;
}
#dragon .tail-box {
  width: 216px;
  height: 278px;
  background: none;
  z-index: 16;
  left: 530px;
  top: 380px;
}
#dragon .tail {
  width: 216px;
  height: 278px;
  z-index: 20;
  background-position: -238px -397px;
}
#dragon .tailTip {
  width: 111px;
  height: 209px;
  z-index: 18;
  background-position: -456px -235px;
  top: -150px;
  left: 160px;
}
#dragon .body-box .legR {
  width: 180px;
  height: 231px;
  background-position: -340px -1px;
  z-index: 23;
  top: 250px;
  left: 90px;
}
#dragon .body-box .legL {
  width: 203px;
  height: 180px;
  background-position: -238px -677px;
  z-index: 16;
  top: 250px;
  left: -100px;
}
/* 左右眼 */
@keyframes eyeL {
  0% {
    left: 64px;
  }
  100% {
    left: 66px;
  }
}
@keyframes eyeR {
  0% {
    left: 141px;
  }
  100% {
    left: 142px;
  }
}
```

我们给定义 `#dragon` 中的每个 div 都设置了相同的背景图片，并设置了绝对定位，然后通过该背景定位的方式让每个部位都可以显示他应该显示发部分。然后通过调整位置让他们到达他们应该在的位置。

最后为了将它放在合适的位置，我们对整条龙进行了缩小。

# 腾讯首页

## 1. 页面结构分析

### 1- 页面总体结构

首先需要说明一点：页面结构划分不唯一。有点类似一千个人眼中有一千个哈姆雷特，页面结构划分也会因人而异。

接下来我们一起来看下腾讯官网的页面结构：

1） 大颗粒度划分下结构

大颗粒度划分是比较粗的划分方式，可以简单的将页面划分为上，中，下三部分，对应头部，中部（内容区）和底部区域。这样划分整体结构会比较简单，CSS 样式命名更具有层级性。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/3amL0HqlTfAoHb4VOiy0SMk3OpYka9ooN4PkZnnb.png)

当然大颗粒划分有缺点：大颗粒划分 HTML 耦合度高，如果页面再次改动，改动比较大的话，会导致整体复用性降低。而细颗粒度则不存在这个问题， 细颗粒度划分结构复用性会比较强。

2） 细颗粒度划分结构

相对大颗粒度划分细粒度划分精度高，如下图：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/chmv5Ii63zRQEKQJKJdNkHFC4VxzraDcWuxH86xH.png)

划分结果：

头部区域、海报区域、面包屑导航区域、媒体库标题、媒体库注释、媒体库内容，关注我们，服务信息和版权新信息。实际开发中要看具体修改频率和修改幅度来定哪种划分方式。

这里说明一下，我们的项目后续任务是按照大颗粒度划分方法和划分结果展开的。另外，因为我们要开发的页面是线上页面，所以很多页面元素间距和尺寸都可以通过浏览器的开发者工具获得。开发者工具可以通过组合按钮：Ctrl + Shift + I 打开，或者通过访问网页点击右键出现菜单项，最后一项检查打开。

3）资源获取

在实际开发中，页面的切图和标注工作大多不是前端开发来做，而是 UI 设计师来做。而我们直接开发线上页面，所以我们可以直接将需要的页面素材通过开发者工具拿过来。至于标注，标注的目的是获取 UI 元素的位置、颜色、大小等信息，因为我们这里采用的是线上页面，所以也可以通过开发者工具搞定。

有些图片是可以直接右键拿到的，右键出现“图片另存为…”；如果右键没有这个选项，可以借助开发者工具，如下所示，gif 图中点击图片的“当前来源：”后的 URL。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/ZMTEtoCTIwT7QHCti7DJJJgZcMUnO4LvPyaMUUXI.gif)

获取尺寸示例：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/vyxnsDZTRvYK1WkdQCCPmLuA0bsbVZPDkB4jQzMZ.png)

我们要自己练习这两个功能，后面开发的素材和具体尺寸都需要自己去获取。

接下来我们看下每个模块的结构，得出每个部分的布局方案草案。每种布局方案具体是怎么回事大家不用着急搞清楚，任务 3 我们会讲到。

### 2- 头部分析

头部部分可细分为 3 部分：头部导航区域，海报区域和面包屑导航区域。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/GLLYX1LN3AhF6kSIssevW6ieJT8BthqvwbsHlrcq.png)

头部导航区域不是标准的三栏布局，所以采用相对定位更灵活，如果是标准三栏布局（各个子元素间距相同），可以采用弹性布局或者浮动布局。

海报区域：可以通过标签的方式引入图片链接也可以通过背景图的方式引入，之后利用相对定位，定位好图片上的文字。

面包屑导航区域：可以直接采用弹性盒模型的方案，然后利用伪类绘制箭头即可。

### 3- 内容区分析

内容区细分为媒体库标题，媒体库注释和媒体库内容。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/H8a5J4cJuL8glESg1XK3mDgICtt88smsQqO7xv7D.png)

媒体库标题：标题可直接使用 HTML `h` 标题标签。

媒体库注释：使用 `p` 或者 `h` 标签。

媒体库内容：内容区的导航可以使用弹性布局或者浮动布局；其下的图片区域也可以使用弹性盒子模型；最后一个上面带有文字，实际和海报上面有文字方案一致，采用相对定位布局。

### 4- 底部分析

底部区域细分为关注我们，服务信息和版权信息。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0511/admin/aOViSZoKLq9fQgTXJS8dSVjJSmijSqdS6y5Yfzqi.png)

关注我们：可以直接使用 `span` 和 `img` 内联标签，之后调整间距即可，也可以采用弹性布局。

服务信息：加入我们，联系我们，法律信息可以采用浮动布局方案，后面的腾讯 logo 采用相对定位布局。

版权信息：两个`p` 标签即可。

## 2. 基础样式编辑

### 1- 完成基础样式编写

基础样式是为了解决各个浏览器之间 CSS 默认值差异问题。目前也有一些成熟的解决方案比如 reset.css 和 Normalize.css，我们这里相当于 reset.css 的简版。代码如下：

```css
a,
b,
big,
body,
dd,
del,
div,
dl,
dt,
em,
font,
form,
h1,
h2,
h3,
h4,
h5,
h6,
html,
i,
iframe,
img,
ins,
label,
li,
ol,
p,
pre,
small,
span,
strong,
u,
ul {
  margin: 0;
  padding: 0;
}

a {
  text-decoration: none;
}

ul,
li {
  list-style: none;
}
```

以上基础样式部分大家可以自行存储以方便日后的页面开发复用。

### 2- 开发整体框架结构的 HTML 代码

整体页面分为三个部分：头部、内容、底部，相对应 3 个 `div` 的 `class` 名分别为 `header`、`content` 和 `footer`。

```html
<!-- 头部区域 -->
<div class="header"></div>
<!-- 内容区域 -->
<div class="content"></div>
<!-- 底部区域 -->
<div class="footer"></div>
```

## 3. 模块开发

我们在任务 1 中提到了三种布局方式：弹性盒子布局，相对定位布局和浮动布局。在这里我们来进一步的阐述与实现。

1）弹性布局

通过 `display:flex` 开启，既可以实现水平方向布局也可以实现垂直方向布局。当盒子宽度不够时，盒子内部元素可以自动换行。适合比较标准的布局方式，也就是内容间距相对统一，尤其适合对自适应要求比较高的标准布局。参考：[CSS 弹性盒子布局详解](https://blog.csdn.net/Mq_sir/article/details/118545778)。

2）相对定位布局

父元素相对定位，子元素绝对定位，俗称“子绝父相”，同上既可以实现水平方向布局也可以实现垂直方向布局。相对定位布局适合无统一标准的布局，也就是间距没有明显规律。另外相对布局也适合 `z-index`方向的层级布局，适合背景图片上面有文字甚至多层的情况。参考：[CSS 中更加高级的布局手段–定位之相对定位](https://blog.csdn.net/m0_64346035/article/details/124116447)。

3）浮动布局

通过 `float:left` 或者 `float:right` 开启，仅可以进行水平方向布局，适合比较标准的布局方式。浮动元素有缺点的地方：会对其后面的元素有影响，导致后面元素继承浮动。为了消除这种影响需要使用 `clear:left` 或 `clear:right`清除。参考：[CSS 浮动](https://blog.csdn.net/Czc1357618897/article/details/122980847)。

至于三种布局方式的其它特性，随着学习的深入，你们可以自行总结。下面我们一起来开始着手开发各个模块。

### 1- 头部开发

头部分成三部分：头部导航、头部海报和头部面包屑。

头部导航要求水平方向上布局，因为各个标签元素之间的间距不统一，所以这里采用相对定位布局。

#### 1-1 头部导航

1）头部导航 HTML

```html
<div class="header">
  <!-- 头部导航 -->
  <div class="header-nav">
    <a class="logo">
      <img src="./imgs/tencent_logo.png" alt="" />
    </a>
    <ul class="menu-list">
      <li>
        <a href="https://www.tencent.com/zh-cn/about.html">简介</a>
      </li>
      <li>
        <a href="https://www.tencent.com/zh-cn/business.html">业务</a>
      </li>
      <li>
        <a href="https://www.tencent.com/zh-cn/employees.html">员工</a>
      </li>
      <li>
        <a href="https://www.tencent.com/zh-cn/esg.html">ESG</a>
      </li>
      <li>
        <a href="https://www.tencent.com/zh-cn/investors.html">投资者</a>
      </li>
      <li>
        <a href="https://www.tencent.com/zh-cn/media.html">媒体</a>
      </li>
    </ul>
    <div class="lang-area">
      <a>简</a> <i class="s-line">|</i> <a>繁</a> <i class="s-line">|</i>
      <a>EN</a>
    </div>
  </div>
</div>
```

强调一些点：头部的 logo 外面要用`a`标签包起来，因为网站的 logo 大都可以点击跳转。头部 logo 最好采用直接`img`引入图片的方式而不是`background`引入的方式，因为从浏览器渲染原理来讲`img`呈现的速度要比背景图片快。

2）头部导航 CSS

```css
.header .header-nav {
  margin: 0px auto;
  height: 72px;
  width: 1200px;
  position: relative;
  display: flex;
}

.header .header-nav .logo {
  position: absolute;
  top: 25px;
}

.header .header-nav .logo img {
  height: 22px;
  width: 168px;
}

.header .header-nav .menu-list {
  display: block;
  height: 72px;
  position: absolute;
  right: 160px;
  top: 0px;
  cursor: pointer;
}

.header .header-nav .menu-list li {
  display: inline-block;
  height: 72px;
  margin-left: 72px;
}

.header .header-nav .menu-list li a {
  color: #2b2e2e;
  font-size: 16px;
  font-weight: bold;
  display: block;
  height: 72px;
  line-height: 72px;
}

.header .header-nav .lang-area {
  position: absolute;
  right: 0;
  top: 25px;
}

.header .header-nav .lang-area a:nth-child(n + 2) {
  opacity: 0.7;
}

.header .header-nav .lang-area .s-line {
  font-size: 12px;
  margin: 0px 3px;
  position: relative;
  top: -2px;
  opacity: 0.7;
}
```

3）头部导航预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/ISqifLJcm5BNIYHIN1ZNefMjb5mSRhz6oC2cMCkH.png)

#### 1-2 头部海报

头部海报因为背景图片上有文字所以采用相对定位布局。

1）头部海报 HTML 结构

```html
<div class="header">
  <div class="header-banner">
    <div class="banner-img-box">
      <img src="./imgs/media-1.jpg" alt="腾讯新闻" />
    </div>
    <div class="banner-txt">
      <h2>媒体资料库</h2>
    </div>
  </div>
</div>
```

> 注意，图片标签`img`最好加上`alt`属性，这个有利于 seo，也就是搜索引擎优化，搜索引擎优化是另一个领域的知识点，在这里我们只知晓即可。

2）头部海报 CSS

```css
.header .header-banner {
  position: relative;
}

.header .banner-img-box {
  position: relative;
  overflow: hidden;
  height: 240px;
}

.header .banner-img-box img {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header .banner-txt {
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  flex-direction: row;
  padding: 0px 80px;
  box-sizing: border-box;
}

.header .banner-txt h2 {
  font-size: 32px;
  margin: 12px 0px;
  padding: 0px;
  font-weight: 100;
  font-style: italic;
}
```

这里我们关注 logo 的`object-fit`，这个 CSS 属性可以调整图片的显示方式，进而调整显示内容的多少。

3）头部海报预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/bLyKhel2YbORttcPv2PN1xl0PXZziq4aCujxLrXP.png)

#### 1-3 头部面包屑

头部面包屑要求水平方向上布局，因为各个标签元素之间间距统一，所以可以采用弹性布局或浮动布局，我们这里采用弹性布局。

1）头部面包屑 HTML 结构

```
<div class="header">
    <div class="header-breadcrumb">
        <div class="breadcrumb-con">
            <ul>
                <li><a href="https://www.tencent.com/zh-cn/index.html">首页</a></li>
                <li><a href="https://www.tencent.com/zh-cn/media.html">媒体</a></li>
                <li><a href="https://www.tencent.com/zh-cn/media/library.html">媒体资料库</a></li>
            </ul>
        </div>
    </div>
</div>
```

2）头部面包屑 CSS

```
.header .header-breadcrumb {
    background: #FBFBFB;
    padding: 18px 0px;
}

.header .header-breadcrumb .breadcrumb-con {
    max-width: 1200px;
    margin: 0 auto;
}

.header .header-breadcrumb .breadcrumb-con ul {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;
}

.header .header-breadcrumb .breadcrumb-con li {
    margin: 0px 12px 0px 0px;
}

.header .header-breadcrumb .breadcrumb-con li a {
    color: inherit;
}

.header .header-breadcrumb .breadcrumb-con li:nth-child(-n + 2)::after {
    content: "";
    display: inline-block;
    vertical-align: middle;
    width: 6px;
    height: 6px;
    margin-left: 12px;
    border-top: 1px solid #2b2e2e;
    border-right: 1px solid #2b2e2e;
    transform: rotate(45deg);
}
```

关注用来绘制面包屑导航的样式：利用伪类 `:after` 结合三角形的边框加上 `transform` 形成，这是一个特定样式，可以保存下来以后同样的场景借鉴此处。

3）头部面包屑预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/o05F0cvfxyBi1pD2Rm3cVWEGu5pWGGUx09eXNb5a.png)

#### 1-4 头部整体 HTML

```
<!-- 头部区域 -->
 <div class="header">
     <!-- 头部导航 相对定位布局-->
     <div class="header-nav">
         <a class="logo">
            <img src="./imgs/tencent_logo.png">
         </a>
         <ul class="menu-list">
             <li>
                 <a href="https://www.tencent.com/zh-cn/about.html">简介</a>
             </li>
             <li>
                 <a href="https://www.tencent.com/zh-cn/business.html">业务</a>
             </li>
             <li>
                 <a href="https://www.tencent.com/zh-cn/employees.html">员工</a>
             </li>
             <li>
                 <a href="https://www.tencent.com/zh-cn/esg.html">ESG</a>
             </li>
             <li>
                 <a href="https://www.tencent.com/zh-cn/investors.html">投资者</a>
             </li>
             <li>
                 <a href="https://www.tencent.com/zh-cn/media.html">媒体</a>
             </li>
        </ul>
        <div class="lang-area">
            <a>简</a>
            <i class="s-line">"</i>
            <a>繁</a>
            <i class="s-line">"</i>
            <a>EN</a>
        </div>
    </div>
    <!-- 头部海报 相对定位布局-->
    <div class="header-banner">
        <div class="banner-img-box">
            <img src="./imgs/media-1.jpg" alt="腾讯新闻">
        </div>
        <div class="banner-txt">
            <h2>媒体资料库</h2>
        </div>
    </div>
    <!-- 头部面包屑 弹性盒布局-->
    <div class="header-breadcrumb">
        <div class="breadcrumb-con">
            <ul>
                <li>
                    <a href="https://www.tencent.com/zh-cn/index.html">首页</a></li>
                <li>
                    <a href="https://www.tencent.com/zh-cn/media.html">媒体</a></li>
                <li>
                    <a href="https://www.tencent.com/zh-cn/media/library.html">媒体资料库</a>
                </li>
            </ul>
        </div>
    </div>
</div>
```

#### 1-5 头部整体 CSS

```
.header {
    width: 100%;
}

.header .header-nav {
    margin: 0px auto;
    height: 72px;
    width: 1200px;
    position: relative;
    display: flex;
}

.header .header-nav .logo {
    position: absolute;
    top: 25px;
}

.header .header-nav .logo img {
    height: 22px;
    width: 168px;
}

.header .header-nav .menu-list {
    display: block;
    height: 72px;
    position: absolute;
    right: 160px;
    top: 0px;
    cursor: pointer;
}

.header .header-nav .menu-list li {
    display: inline-block;
    height: 72px;
    margin-left: 72px;
}

.header .header-nav .menu-list li a {
    color: #2b2e2e;
    font-size: 16px;
    font-weight: bold;
    display: block;
    height: 72px;
    line-height: 72px;
}

.header .header-nav .lang-area {
    position: absolute;
    right: 0;
    top: 25px;
}

.header .header-nav .lang-area a:nth-child(n+2) {
    opacity: 0.7;
}

.header .header-nav .lang-area .s-line {
    font-size: 12px;
    margin: 0px 3px;
    position: relative;
    top: -2px;
    opacity: 0.7;
}

.header .header-banner {
    position: relative;
}

.header .banner-img-box {
    position: relative;
    overflow: hidden;
    height: 240px;
}

.header .banner-img-box img {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.header .banner-txt {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    padding: 0px 80px;
    box-sizing: border-box;
}

.header .banner-txt h2 {
    font-size: 32px;
    margin: 12px 0px;
    padding: 0px;
    font-weight: 100;
    font-style: italic;
}

.header .header-breadcrumb {
    background: #FBFBFB;
    padding: 18px 0px;
}

.header .header-breadcrumb .breadcrumb-con {
    max-width: 1200px;
    margin: 0 auto;
}

.header .header-breadcrumb .breadcrumb-con ul {
    display: flex;
}

.header .header-breadcrumb .breadcrumb-con li {
    margin: 0px 12px 0px 0px;
}

.header .header-breadcrumb .breadcrumb-con li a {
    color: inherit;
}

.header .header-breadcrumb .breadcrumb-con li:nth-child(-n + 2)::after {
    content: "";
    display: inline-block;
    vertical-align: middle;
    width: 6px;
    height: 6px;
    margin-left: 12px;
    border-top: 1px solid #2b2e2e;
    border-right: 1px solid #2b2e2e;
    transform: rotate(45deg);
}
```

### 2- 内容区开发

内容区分成三部分：内容标题、内容注释和内容数据。

内容标题只是一行文字不涉及布局方案，直接采用`h2`标签，内容注释同理采用`h5`标签。内容数据主要要求水平方向上布局，因为图片部分间距统一且会要求自适应，所以我们采用弹性布局。

#### 2-1 内容区 HTML

```
<!-- 内容区域 -->
<div class="content">
    <!-- 内容标题 -->
    <h2 class="content-title">欢迎来到腾讯媒体资料库</h2>
    <!-- 内容注释 -->
    <h5 class="content-tip">
        媒体库中的图像和视频仅供个人或编辑使用。请求更多信息您可以发送电子邮件至<a href="mailto:gc@tencent.com">gc@tencent.com</a>
    </h5>
    <!-- 内容数据 弹性盒布局-->
    <div class="content-data">
        <div class="tab-box">
            <a class="ative">企业图片</a>
            <a>活动图集</a>
            <a>视频资料</a>
        </div>
        <div class="img-box">
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div>
                <img src="./imgs/media.jpg" alt="媒体资料库">
            </div>
            <div class="last-img">
                <img src="./imgs/media.jpg" alt="媒体资料库">
                <div class="img-blue"></div>
                <div class="img-txt">
                    <a>
                        <h3>查看全部</h3>
                        <p>10张图片</p>
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>
```

我们可以关注学习下上面邮箱的 `a` 标签：

```
<a href="mailto:gc@tencent.com">gc@tencent.com</a>
```

`a` 标签的 `href` 属性也可以跳转到邮箱。要了解到`href`不仅可以是一个 URL，还可以是一个邮箱地址。

#### 2-2 内容区 CSS

```
.content {
    margin: 0 auto;
    max-width: 1200px;
    padding-top: 72px;
}

.content .content-title {
    margin-bottom: 40px;
    font-size: 32px;
    color: #0052D9;
    font-weight: normal;
}

.content .content-tip {
    font-size: 18px;
    font-weight: normal;
    margin: 12px 0px;
}

.content .content-tip a {
    color: #0A43C8;
}

.content .content-data .tab-box {
    margin: 36px 0px;
    padding: 0 12px;
}

.content .content-data .tab-box a {
    font-weight: bold;
    padding: 6px 0px;
    margin: 0px 24px 0px 0px;
}

.content .content-data .tab-box a.ative {
    border-bottom: 3px solid #0052D9;
    color: #0052D9;
}

.content .content-data .img-box {
    display: flex;
    flex-wrap: wrap;
    margin: 36px 0px 36px -24px;
}

.content .content-data .img-box>div {
    width: calc(25% - 24px);
    height: 188px;
    margin: 0px 0px 24px 24px;
}

.content .content-data .img-box>div img {
    height: 100%;
    width: 100%;
}

.content  .content-data .last-img {
    position: relative;
}

.content  .content-data .last-img .img-blue {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    height: 100%;
    background: rgba(25, 74, 195, 0.8);
}

.content  .content-data .last-img .img-txt {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0px;
    text-align: center;
    display: flex;
    align-items: center;
}

.content  .content-data .last-img .img-txt a {
    width: 100%;
}

.content  .content-data .last-img .img-txt a h3 {
    font-size: 24px;
    margin: 12px 0px;
    color: #fff;
    font-weight: normal;
}

.content  .content-data .last-img .img-txt a p {
   font-size: 16px;
   line-height: 1.5em;
   margin: 12px 0px;
   padding: 0px;
   color: #fff;
   font-weight: normal;
}
```

上面图片宽度计算时用了属性 `calc` ：

```
.content .content-data .img-box>div {
    width: calc(25% - 24px);
    height: 188px;
    margin: 0px 0px 24px 24px;
}
```

`calc` 这个是 CSS 计算属性，它可以用来动态计算数值，宽度、高度等。它的用法有一个需要注意的地方，就是 ( ) 括号内中间的符号两边必须有空格，否则会失效。

内容区预览：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/yEAbuAfixntEyDCpN9wBqLUEaIp8YqtuHLl5R2R3.png)

### 3- 底部区域开发

底部区域分成三部分：关注我们、相关服务和版权信息。

#### 3-1 关注我们

关注我们要求水平方向上布局，因为间距统一，所以可以采用弹性布局或者浮动布局，这里我们采用的是弹性布局。

1）关注我们 HTML 结构

```
<div class="footer">
    <!-- 底部盒子 -->
    <div class="footer-wrap">
        <!-- 关注我们 -->
        <div class="focus-us">
            <h3>关注我们</h3>
            <ul class="focus-list">
                <li>
                    <img src="./imgs/icon_wechat.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_weibo.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_twitter.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_in.png" alt="img">
                </li>
            </ul>
        </div>
    </div>
</div>
```

2）关注我们 CSS

```
.footer {
    width: 100%;
    background: #fbfbfb;
}

.footer .footer-wrap {
    width: 1200px;
    margin: 0px auto;
    height: 480px;
    position: relative;
}

.footer .footer-wrap .focus-us h3 {
    font-weight: normal;
    margin-right: 33px;
}

.footer .footer-wrap .focus-us {
    display: flex;
    height: 55px;
    width: 100%;
    border-bottom: 1px solid #f2f3f5;
    padding-top: 33px;
    margin-bottom: 40px;
    box-sizing: content-box;

}

.footer .footer-wrap .focus-us .focus-list {
    display: flex;
}

.footer .footer-wrap .focus-us .focus-list li {
    margin-right: 28px;
}

.footer .footer-wrap .focus-us .focus-list li img {
    width: 28px;
    height: 28px;
}
```

3）关注我们预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/BJprxC41G38YySnvCdLI4pFGCWwuc1wbY0cVwwWR.png)

#### 3-2 相关服务

相关服务主要要求水平方向上布局，腾讯 logo 因为位置比较特殊，所以采用相对定位布局；除了 logo 的剩余部分间距统一且要求在水平方向上布局，所以可以使用弹性布局与浮动布局，这里我们采用浮动布局。

1）相关服务 HTML

```
<div class="footer">
    <!-- 底部盒子 -->
    <div class="footer-wrap">
        <div class="service">
            <div class="join-us">
                <!-- 添加类名 sublist_show 显示子菜单 -->
                <h3>加入我们</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://careers.tencent.com/">社会招聘</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://join.qq.com/">校园招聘</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://careers.tencent.com/en-us/home.html">国际招聘</a>
                    </li>
                </ul>
            </div>
            <div class="contact-us">
                <h3>联系我们</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/customer-service.html">客户服务</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/partnership.html">合作洽谈</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://spd.tencent.com/portal">腾讯采购</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/enquiry.html">媒体及投资者</a>
                    </li>
                </ul>
            </div>
            <div>
                <h3>法律信息</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/service-agreement.html">服务协议</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/privacy-policy.html">隐私政策</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://ipr.tencent.com/">知识产权</a>
                    </li>
                </ul>
            </div>
        </div>
        <!-- 腾讯logo -->
        <div class="tencent-logo">
            <img src="./imgs/tencent_logo.png" alt="Tencent腾讯">
        </div>
    </div>
</div>
```

2）相关服务 CSS

```
.footer .footer-wrap .service .join-us {
    float: left;
    width: 216px;
}

.footer .footer-wrap .service .contact-us {
    float: left;
    width: 216px;
}

.footer .footer-wrap .service h3 {
    font-size: 20px;
    color: #5f6464;
    font-weight: normal;
    margin-bottom: 30px;
}

.footer .footer-wrap .service ul li a {
    display: block;
    font-size: 16px;
    color: #5f6464;
    font-weight: normal;
    margin-bottom: 18px;
}

.footer .footer-wrap .tencent-logo {
    display: block;
    height: 28px;
    width: 212px;
    position: absolute;
    right: 75px;
    top: 50%;
    margin-top: -21px;
}

.footer .footer-wrap .tencent-logo img {
    width: 100%;
}
```

3）相关服务预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/8pTNspeYDPbzfxdJzLnTZwBbfoO2eQ7i7Cwpt38z.png)

#### 3-3 版权信息

版权信息两个块元素标签即可实现。

1）版权信息 HTML

```
<div class="footer">
    <!-- 底部盒子 -->
    <div class="footer-wrap">
        <div class="copyright-box">
            <ul class="links">
                <li>
                    <a target="_blank" href="https://www.tencent.com/zh-cn/statement.html">法律声明</a>
                </li>
                <li>
                    <a target="_blank" href="https://www.tencent.com/zh-cn/integrity-policy.html">阳光准则</a>
                </li>
                <li>
                    <a target="_blank" href="https://www.tencent.com/zh-cn/sitemap.html">网站地图</a>
                </li>
                <li>
                    <a target="_blank" href="http://beian.miit.gov.cn/">粤网文【2017】6138-1456号</a>
                </li>
                <li>
                    <a target="_blank" href="http://beian.miit.gov.cn/">粤B2-20090059</a>
                </li>
                <li>
                    <a target="_blank" href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=44030502008569">粤公网安备
                        44030502008569号</a>
                </li>
            </ul>
            <p class="copyright">
                Copyright © 1998 - 2022 Tencent. All Rights Reserved. 腾讯公司 版权所有
            </p>
        </div>
    </div>
</div>
```

这块可以关注学习 `a` 标签的另一个属性`target`，`target`可以当前窗口打开，也可以 `"_blank"` 新窗口打开，默认是当前窗口。

2）版权信息 CSS

```
.footer .footer-wrap .copyright-box {
    clear: both;
    padding-top: 18px;
}

.footer .footer-wrap .copyright-box .links {
    display: flex;
}

.footer .footer-wrap .copyright-box .links li {
    display: inline-block;
    margin-right: 20px;
}

.footer .footer-wrap .copyright-box .links li a {
    font-size: 14px;
    color: #5f6464;
    margin-bottom: 0px;
}

.footer .footer-wrap .copyright-box .copyright {
    font-size: 14px;
    color: #5f6464;
    float: left;
    width: 100%;
    margin-top: 12px;
}
```

上面有一个样式：

```
.footer .footer-wrap .copyright-box {
    clear: both;
    padding-top: 18px;
 }
```

这里用了`clear:both`，这个用法既可以清除左浮动也可以清除右浮动，确保当前元素不上浮。

3）版权信息预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0523/admin/8aaoiGv7Fa7SqDrAWLBHbjI8lkIDzXqiPTnRQ53N.png)

#### 3-4 底部区域整体 HTML

```
<!-- 底部区域 -->
<div class="footer">
    <!-- 底部盒子 浮动布局、相对定位-->
    <div class="footer-wrap">
        <!-- 关注我们 弹性盒子布局-->
        <div class="focus-us">
            <h3>关注我们</h3>
            <ul class="focus-list">
                <li>
                    <img src="./imgs/icon_wechat.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_weibo.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_twitter.png" alt="img">
                </li>
                <li>
                    <img src="./imgs/icon_in.png" alt="img">
                </li>
           </ul>
        </div>
        <!-- 相关服务  浮动布局和相对定位布局-->
        <div class="service">
            <div class="join-us">
                <h3>加入我们</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://careers.tencent.com/">社会招聘</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://join.qq.com/">校园招聘</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://careers.tencent.com/en-us/home.html">国际招聘</a>
                    </li>
               </ul>
            </div>
            <div class="contact-us">
                <h3>联系我们</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/customer-service.html">客户服务</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/partnership.html">合作洽谈</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://spd.tencent.com/portal">腾讯采购</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/enquiry.html">媒体及投资者</a>
                    </li>
                </ul>
            </div>
            <div>
                <h3>法律信息</h3>
                <ul>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/service-agreement.html">服务协议</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://www.tencent.com/zh-cn/privacy-policy.html">隐私政策</a>
                    </li>
                    <li>
                        <a target="_blank" href="https://ipr.tencent.com/">知识产权</a>
                    </li>
                 </ul>
            </div>
         </div>
         <!-- 腾讯logo -->
         <div class="tencent-logo">
             <img src="./imgs/tencent_logo.png" alt="Tencent腾讯">
         </div>
         <!-- 版权信息 -->
         <div class="copyright-box">
             <p class="links">
                 <a target="_blank" href="https://www.tencent.com/zh-cn/statement.html">法律声明</a>
                 <a target="_blank" href="https://www.tencent.com/zh-cn/integrity-policy.html">阳光准则</a>
                 <a target="_blank" href="https://www.tencent.com/zh-cn/sitemap.html">网站地图</a>
                 <a target="_blank" href="http://beian.miit.gov.cn/">粤网文【2017】6138-1456号</a>
                 <a target="_blank" href="http://beian.miit.gov.cn/">粤B2-20090059</a>
                 <a target="_blank" href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=44030502008569">粤公网安备
                 44030502008569号</a>
             </p>
             <p class="copyright">
                 Copyright © 1998 - 2022 Tencent. All Rights Reserved. 腾讯公司 版权所有
             </p>
        </div>
    </div>
</div>
```

#### 3-3-5 底部区整体 CSS

```
.footer {
    width: 100%;
    background: #fbfbfb;
}

.footer .footer-wrap {
    width: 1200px;
    margin: 0px auto;
    height: 480px;
    position: relative;
}

.footer .footer-wrap .focus-us h3 {
    font-weight: normal;
    margin-right: 33px;
}

.footer .footer-wrap .focus-us {
    display: flex;
    height: 55px;
    width: 100%;
    border-bottom: 1px solid #f2f3f5;
    padding-top: 33px;
    margin-bottom: 40px;
}

.footer .footer-wrap .focus-us .focus-list {
    display: flex;
}

.footer .footer-wrap .focus-us .focus-list li {
    margin-right: 28px;
}

.footer .footer-wrap .focus-us .focus-list li img {
    width: 28px;
    height: 28px;
}

.footer .footer-wrap .service .join-us {
    float: left;
    width: 216px;
}
```

## 4. 页面优化

### 1- HTML 使用优化

1） 使用更加语义化的标签

语义化提高了代码的可读性和结构化，便于后期维护和不同开发者之间的协作。针对这点我们可以将头部区域的 `div` 标签改为 `header`标签，底部区域标签改为 `footer`。代码如下：

```
<!-- 头部区域 -->
  <header class="header">
  </header>
  <!-- 内容区域 -->
  <div class="content">
  </div>
  <!-- 底部区域 -->
  <footer class="footer">
  </footer>
```

### 2- CSS 使用优化

1） 优化 CSS 样式的命名规则，让其更具有完整语义化和层级性。

比如我们可以优化头部部分样式，代码如下：

优化前：

```
.header .header-nav .logo {
    position: absolute;
    top: 25px;
}
```

优化后：

```
.header .header-nav .header-nav-logo {
    position: absolute;
    top: 25px;
}
```

优化前：

```
.header .header-nav .logo h1 {
    position: absolute;
    top: 25px;
}
```

优化后：

```
.header .header-nav .header-nav-logo .header-nav-logo-h1 {
    position: absolute;
    top: 25px;
}
```

当然这点涉及一个问题：高效开发和 CSS 完整语义优化之间的平衡，过于追求完整语义化和层级性会降低开发效率。至于究竟优化到哪种程度，我们可以慢慢总结，可以总结出一套 CSS 样式命名规范来。

2） 提取公共样式

本项目中公共样式不明显。上下两个腾讯 logo 可以提取但是大小不一致，因此没有提取的必要。如果两个 logo 大小一致，我们可以提取为以下代码：

```
.tencent-logo {
    height: 22px;
    width: 168px;
}
```

3） 提取特殊样式

本项目中一些特殊样式，比如面包屑导航的小三角，可以单独拿出来，因为往往特殊样式具备唯一性，可复用性更高，如果有其他开发项目需要可以直接拿过去使用。

### 3- 性能优化

工作之后你会发现，开发任务往往并不是最难的，难的是如何做好性能优化。互联网用户终端（用户的电脑或者用户的手机）是多样的，有的是有线网有的是无线网，有的是 5g 网有的是 4g 网，有人在信号良好的城市中心，有人在信号很差的地铁上……

性能优化就是为了尽可能保证页面在各种复杂网络情况下，依然能够有良好的加载速度与使用体验。同时性能优化也是进行各种体验优化的前提。

1） 减少 HTML 嵌套的层级

层级越少，实现效果的代码也就越少，代码越少性能也就越好。不知道你注意到没有，本项目用了好几处无序列表 `ul` 嵌套 `li`。内部包含 `a` 标签，实际上是可以去掉 `ul` 和 `li`，直接使用 `a` 链接。

我们再来看另一种实现布局效果的方法：利用标签元素的默认性质布局。

- 块元素和块元素或者和内联元素元素一起，换行显示，所以适合垂直方向上布局
- 两个内联元素在一起，不换行显示，所以适合水平方向上布局

> HTML（超文本标记语言）中元素大多数都是“块级”元素。块级元素占据其父元素（容器）的整个水平空间，垂直空间等于其内容高度，因此创建了一个“块”。通常浏览器会在块级元素前后另起一个新行，一个“内联“或者“行内”元素只占据对应标签所包含的空间。

这种布局方式有其局限性，但是一旦可以实现需求效果，就能明显减少代码量，我们要注意掌握。

下面我们一起来实现下 用`a` 标签代替`ul`和`li`。

HTML 代码如下：

```
<div class="menu-list">
    <a href="https://www.tencent.com/zh-cn/about.html">简介</a>
    <a href="https://www.tencent.com/zh-cn/business.html">业务</a>
    <a href="https://www.tencent.com/zh-cn/employees.html">员工</a>
    <a href="https://www.tencent.com/zh-cn/esg.html">ESG</a>
    <a href="https://www.tencent.com/zh-cn/investors.html">投资者</a>
    <a href="https://www.tencent.com/zh-cn/media.html">媒体</a>
</div>
```

CSS 代码如下：

```
.menu-list {
    height: 72px;
    position: absolute;
    right: 160px;
    cursor: pointer;
    line-height: 72px;
}
.menu-list a {
    margin-left: 72px;
    color: #2b2e2e;
    font-size: 16px;
    font-weight: bold;
}
```

2）CSS 性能优化

CSS 多使用 `link` 外链的方式，取代直接使用内联样式。`link` 外链可以利用浏览器的多线程机制加快样式文件的下载，同时也有利于 seo。seo 翻译过来是搜索引擎优化，这里不做详细讲解，如果你想了解更多，可自行查找资料学习。

3）减少图片的大小

一个完整的 HTML 文件，除了 HTML，CSS 和 JavaScript（后面会学习到），还会链接各种外部资源文件，比如图片、音频和视频等。如果外部资源所占存储空间过大，加载或显示会很慢，体验也很不友好。我们应该注意到项目中有好多图片的使用。在这里提供几个图片优化的方案：

- 直接找 UI 设计师优化
- 借助美图秀秀或 Photoshop
- 借助第三方平台：[TinyPNG – Compress WebP, PNG and JPEG images intelligently](https://tinypng.com/)

至于优化到什么程度合适，这里有一个平衡：图片大小和图片质量。应该说保证图片质量的前提下所占空间越小越好。

# 极客之道

## 1. 页面分析

首页内容有很多，一下子好像不知道如何下手，等我们分析完你会发现，内容虽然多，但无非也就几个类型的模块而已，且看下图：

![img](https://one-assets.jiker.com/simditor/2019/1218/vpUJEDXDfj2p9zaLFs7Z3AdYbX5lsw8LNgejIQ7h.png)

第一类： 公用模块：头部，尾部

第二类： 使用轮播方式展示的模块： banner 部分，学员故事部分

第三类：min 广告位， 最新课程，职业方向，知识体系，企业合作

既然类型相同那么他们在页面结构和样式编写上就会存在一定的相同部分。

按照我们的分析，先完成我们的整体页面结构。然后再一步步的完成每个模块的内容，让我们的页面陆续的丰满起来。

```
<div id="jk-header"></div>
<div id="pager">
  <!-- 广告位 -->
  <div class="jk-banner"></div>
  <!-- end 广告位 -->
  <!-- min 广告位 -->
  <div class="minbanner"></div>
  <!-- end min广告位 -->
  <!-- jk最新课程 -->
  <div class="jk-uptodate"></div>
  <!-- end jk最新课程 -->
  <!-- 职业方向 -->
  <div class="zhiye"></div>
  <!-- end 职业方向 -->
  <!-- 知识体系 -->
  <div class="vip"></div>
  <!-- end 知识体系 -->
  <!-- 学员故事 -->
  <div class="jk-story"></div>
  <!-- end 学员故事 -->
  <!--企业合作-->
  <div class="jk-partner"></div>
  <!--end 企业合作-->
</div>
<!--footer-->
<div id="footer"></div>
<!--end footer-->
```

这就是页面的整体结构了，有了整体结构，我们还需要完成基础公用样式的编写，新建公用 css 样式文件： common.css

```css
@charset "utf-8";
blockquote,
body,
button,
dd,
dl,
dt,
fieldset,
figure,
form,
h1,
h2,
h3,
h4,
h5,
h6,
input,
legend,
li,
ol,
p,
a,
pre,
select,
td,
textarea,
th,
ul {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
	-webkit-font-smoothing: antialiased;
	 -moz-osx-font-smoothing: grayscale;
	 list-style: none;
	 text-decoration: none;
	 /* 针对图标字体进行抗锯齿渲染。font-smoothing是非标准的CSS定义。它被列入标准规范的草案中，后由于某些原因从web标准中被移除了 */
	font-family: Verdana, "Lantinghei SC","Hiragino Sans GB", "Microsoft Yahei", Helvetica, arial, \5b8b\4f53, sans-serif
}

button, h1, h2, h3, h4, h5, h6, input, select, textarea {
    font-size: 100%;
    font-weight: 400;
    -webkit-font-smoothing: antialiased;
```

我们给常用的标签定义了基础样式。随着整个项目页面的增加， commom.css 文件内的内容还会继续增加。思考下我们在基础样式里的 font-size:100%；的作用是什么？

- 在上述 CSS 代码中，`font-size: 100%;` 用于确保文档中的字体大小是基于用户代理（浏览器）的默认字体大小计算的。这是一种通用的 CSS 规则，用于确保文档中的文本大小不受浏览器或父元素的字体大小设置影响，以提供一致性的字体大小和可读性。

这时，我们定义了整个页面的结构和公用的基础样式，如果是多人协作开发，那么就可以每个人去完成自己负责的模块了。

当然本次项目我们是自己独立完成的。接下来我们完成公用首尾的开发。

## 2. 头部和尾部公共模块开发

![img](https://one-assets.jiker.com/simditor/2019/1218/s1RTqUiugMVJVRMlOLzcvAudSjEil9BgSOiZJzTV.png)

我们看到头部承担了 logo 展示、下拉导航、搜索和登录注册的功能。

那么我们需要按照功能进行导航结构划分，然后通过 float：left ;来进行结构调整。

```html
<div id="jk-header">
  <div class="header">
    <!--logo-->
    <h1><a href="#"><img src="logo.png"</a></h1>
    <!--nav-->
    <nav></nav>
    <!--search-->
    <div class="search"></div>
    <!--login-->
    <div class="nav-other"></div>
  </div>
</div>
```

我们给每个模块定义宽度，然后通过左浮动进行结构图调整，但要注意给父级标签添加清除浮动。

头部内容我们重点来看下拉部分的实现。先看代码：

```html
<nav>
  <ul>
    <li class="careerpath">
      <a href="#">职业</a><i class="slide-icon"></i>
      <div class="zhiye-submenu slide-submeu">
        <strong>前端</strong>
        <a href="#"><i class="web-icon"></i>Web前端工程师</a>
        <a href="#"><i class="wx-icon"></i>微信小程序</a>
        <a href="#"><i class="ios-icon"></i>iOS工程师</a>
        <strong>后端</strong>
        <a href="#"><i class="python-icon"></i>Python工程师</a>
        <a href="#"><i class="php-icon"></i>PHP工程师</a>
        <a href="#"><i class="golang-icon"></i>Golang工程师</a>
        <a href="#"><i class="java-icon"></i>JavaWeb工程师</a>
      </div>
    </li>
    <li>
      <a href="#" class="ying">实战营</a>
    </li>
  </ul>
</nav>
```

在这里使用无序列表 `ul>li` 来进行排序，`li` 里包含了 `<a>` 标签和 `<div> .<a>` 标签用来显示导航标题，`<div>` 里的内容需要鼠标覆盖的 `:hover` 效果显示出来，下拉菜单的列表内容。

下面是 css 样式的实现：

```css
#jk-header nav {
  /*width: 540px;*/
  display: inline-block;
  float: left;
}

#jk-header nav li {
  color: #555;
  list-style: none;
  line-height: 69px;
  padding-right: 32px;
  text-decoration: none;
  font-size: 15px;
  float: left;
  cursor: pointer;
  position: relative;
}

#jk-header nav li:hover .slide-submeu {
  display: block;
}

#jk-header nav li i.slide-icon {
  transition: All 0.4s ease-in-out;
  -webkit-transition: All 0.4s ease-in-out;
  -moz-transition: All 0.4s ease-in-out;
  -o-transition: All 0.4s ease-in-out;
}

#jk-header nav li:hover i.slide-icon {
  transform: rotate(180deg);
  -webkit-transform: rotate(180deg);
  -moz-transform: rotate(180deg);
  -o-transform: rotate(180deg);
  -ms-transform: rotate(180deg);
}

#jk-header nav li i.slide-icon {
  background: url(../img/icon.png);
  background-position: 0px -47px;
  display: inline-block;
  width: 11px;
  margin-left: 5px;
  height: 7px;
}

#jk-header nav li .ying {
  position: relative;
}

#jk-header nav li .ying:before {
  content: "";
  display: block;
  position: absolute;
  top: -9px;
  right: -16px;
  width: 16px;
  height: 16px;
  background: url(../img/ying_icon.png) no-repeat center center;
}
```

顺便我们还给下来的 icon 做了一个反正的动画效果。

其他部分都是正常的页面结构布局，不做过多讲解。

接下来我们看下尾部：

![img](https://one-assets.jiker.com/simditor/2019/1218/g4mn9b8OH4yI96iBra9adlkoHmCxilpdzq1XHxw2.png)

尾部比较平淡无奇，不过这里我们使用了雪碧图来完成分享 icon 的显示：

```html
<!-- footer -->
<div id="footer">
  <div class="footer-content">
    <div class="contact-way">
      <div class="share-way">
        <a href="#" class="weixin-icon"></a>
        <a href="#" class="sina-icon"></a>
        <a href="#" class="facebook-icon"></a>
        <a href="#" class="google-icon"></a>
      </div>
    </div>
    <nav>
      <a href="#" target="_blank">关于我们</a><i>|</i> <a href="#">加入我们</a
      ><i>|</i> <a href="#">联系我们</a><i>|</i>
      <a href="#" target="_blank">企业合作</a><i>|</i> <a href="#">讲师合作</a
      ><i>|</i> <a href="#">帮助中心</a><i>|</i> <a href="#">黑板报</a><i>|</i>
      <a href="#">友情链接</a>
    </nav>
    <div class="copyright">
      Copyright © 2013-2018 jikexueyuan.com All Rights Reserved.
      京ICP备11018032号 京公网安备11010802013056
    </div>
  </div>
</div>
<!-- end footer -->
```

做为公用模块为了避免可能的冲突这里我们没有才用 footer 标签来作为底部的结构标签。

页面比较简单，接下来我们看下。样式的编写。

```css
/* footer */
#footer {
  margin-top: 70px;
  position: relative;
  font-size: 12px;
  background: #fff;
  box-sizing: border-box;
  padding-bottom: 20px;
  border-top: 1px solid #e4e4e4;
}
#footer .footer-content {
  width: 1000px;
  margin: 0 auto;
  text-align: center;
}
#footer .contact-way {
  box-sizing: border-box;
  width: 240px;
  z-index: 100;
  background: #fff;
  margin: 20px auto;
}
#footer .other-way a {
  background: url(../img/otherway.png) 0 0 no-repeat;
  display: inline-block;
  width: 22px;
  height: 18px;
  margin-right: 20px;
}
#footer .other-way a.weixin-icon {
  background-position: -28px 0px;
}
#footer .other-way a.sina-icon {
  background-position: 0px 0px;
}
#footer .other-way a.facebook-icon {
  background-position: -104px 0px;
}
#footer .other-way a.google-icon {
  background-position: -80px 0px;
}
#footer nav {
  border-bottom: 1px solid #f0f0f0;
  padding: 0px 0px 20px 0px;
}
#footer nav a {
  padding: 4px 10px;
  color: #666;
  text-decoration: none;
}
#footer nav i {
  color: #e4e4e4;
  font-style: normal;
}
#footer .copyright {
  color: #999;
  padding: 10px 0;
}
```

细心的你一定发现了，在定义样式的时候我们一致都在用 模块的 ID 作为最外层，开始编写样式，最大限度的避免样式冲突的可能，毕竟作为公用模块，我们并不清楚以后他会在那些页面中被引用。

好了头部写完了，接下来就是幻灯模块出场了。

## 3. 幻灯模块开发

在整个页面中有两部分用到了幻灯模。

先看下第一个幻灯模块的效果：

![img](https://one-assets.jiker.com/simditor/2019/1218/nezJLr3wlXCPNtvbOmH2exdnjAmU2JUKybG4w1Wt.png)

这个模块相对复杂一些，在幻灯的层上又叠加了导航模块和新闻模块。

接下来我们先看下页面布局：

```
<!-- jk-banner -->
	<div class="jk-banner">
        <!--幻灯模块-->
		<div class="banner-container">
			<span id="banner-arrow-left" class="banner-arrow-left"></span>
			<span id="banner-arrow-right" class="banner-arrow-right"></span>
			<div class="swiper-wrapper">
				<a href="#"></a>
			</div>
			<div class="banner-pagination">
				<span class="swiper-pagination-switch swiper-active-switch"></span>
				<span class="swiper-pagination-switch"></span>
				<span class="swiper-pagination-switch"></span>
				<span class="swiper-pagination-switch"></span>
			</div>
		</div>
        <!--幻灯模块-->
		<!-- 极客头条 -->
		<div class="subscription-container">
			<h3>极客头条</h3>
			<ul class="subscription-list">
				<li><img src="img/icon2.png"/>
					<p><a href="#" target="_blank">极客训练日干货实录：敏捷开发核心实践</a></p>
				</li>
				<li><img src="img/icon2.png"/>
					<p><a href="#" target="_blank">VIP新课 | 光线投射</a></p>
				</li>
				<li><img src="img/icon2.png" alt="VIP新课 | 3D动画">
					<p><a href="#" target="_blank">VIP新课 | 3D动画</a></p>
				</li>
				<li><img src="img/icon2.png" alt="VIP新课 | OBJ模型">
					<p><a href="#" target="_blank">VIP新课 | OBJ模型</a></p>
				</li>
				<li><img src="img/icon2.png" alt="VIP新课 | 纹理">
					<p><a href="#" target="_blank">VIP新课 | 纹理</a></p>
				</li>
				<li><img src="img/icon2.png" alt="VIP新课 | 纹理">
					<p><a href="#" target="_blank">VIP新课 | 纹理</a></p>
				</li>
			</ul>
		</div>
		<!-- 极客头条 end -->
		<!-- 侧导航 -->
		<div class="aside-allCategory">
			<ul>
				<li>
					<div><a href="#">前端开发</a></div>
				</li>
				<li>
					<div><a href="#">前端开发</a></div>
				</li>
				<li>
					<div><a href="#">前端开发</a></div>
				</li>
				<li>
					<div><a href="#">前端开发</a></div>
				</li>
			</ul>
		</div>
		<!-- 侧导航 end -->
	</div>
```

这样我们要注意的是，幻灯的内容是通过 swiper-wrapper 元素内的 `<a>` 标签设置背景来实现的。幻灯效果的实现我们在上一个项目（小试牛刀中进行了讲解）。

新闻和导航，我们用过绝对定位和 z-index 来进行布局.实现在幻灯上的覆盖。

左侧导航有两种实现方式：

1. 借助 js 来实现 hover 导航展开效果；
2. 参考头部导航使用纯 css 来实现。

接下来我们来查看第二个幻灯模块的实现效果：

![img](https://one-assets.jiker.com/simditor/2019/1218/yG8vOoho0e8ZRcp9hsNjLdH1ADhFTqsIn0KIHiMx.png)

这三个学员故事框是可以滚动轮播的。接下来我们看下 html 代码的布局：

```
<!-- 学员故事 -->
<div class="jk-story">
	<div class="story-container">
		<span class="story-arrow-left"></span>
		<span class="story-arrow-right"></span>
		<div class="swiper-wrapper">
			<ul style="width: 3000px;">
				<li>
					<a href="#">
						<div class="story-content">
							<span>学员故事</span>
							<p>Web大前端工程师就业班五期 03 班学员，某 985 大学信息与计算科学 2016 。</p>
							<div class="story-info">
								<img src="img/user.jpg">
								<p>路昕宇</p>
								<span>入职 浪弯融科科技公司</span>
							</div>
						</div>
					</a>
				</li>
				<li>
					<a href="#">
						<div class="story-content">
							<span>学员故事</span>
							<p>Web大前端工程师就业班五期 03 班学员，某 985 大学信息与计算科学 2016 。</p>
							<div class="story-info">
								<img src="img/user.jpg">
								<p>路昕宇</p>
								<span>入职 浪弯融科科技公司</span>
							</div>
						</div>
					</a>
				</li>
				<li>
					<a href="#">
						<div class="story-content">
							<span>学员故事</span>
							<p>Web大前端工程师就业班五期 03 班学员，某 985 大学信息与计算科学 2016 。</p>
							<div class="story-info">
								<img src="img/user.jpg">
								<p>路昕宇</p>
								<span>入职 浪弯融科科技公司</span>
							</div>
						</div>
					</a>
				</li>
				<li>
					<a href="#">
						<div class="story-content">
							<span>学员故事</span>
							<p>Web大前端工程师就业班五期 03 班学员，某 985 大学信息与计算科学 2016 。</p>
							<div class="story-info">
								<img src="img/user.jpg">
								<p>路昕宇</p>
								<span>入职 浪弯融科科技公司</span>
							</div>
						</div>
					</a>
				</li>
			</ul>
		</div>
	</div>
</div>
<!-- end 学员故事 -->
```

通过观察可以发现 学员故事的幻灯模块和第一个 banner 幻灯模块很相似，无非就是将 swiper-wrapper 中的展示内容换成了 `<li><li>`中的内容。

一般来说 swiper-wrapper 内 `<ul>` 的宽度是通过 js 计算得出的，在本次项目不会涉及 js 的教学，所以我们用一个较大的固定宽度来代替 `<ul style="width:30000">`。

这里我们给出 css 样式以便各位参考：

```css
/* stroy */
.jk-story {
  margin: 20px auto 0;
  width: 1000px;
  height: 200px;
  overflow: hidden;
}
.jk-story .story-container {
  width: 1000px;
  height: 200px;
  position: relative;
  overflow: hidden;
}
.jk-story .story-container .swiper-slide {
  position: relative;
  text-align: center;
  float: left;
  background: #f4f4f4 !important;
}
.jk-story ul {
  height: 200px;
}
.jk-story ul li {
  float: left;
  width: 327px;
  height: 200px;
  position: relative;
  margin-right: 7px;
  transition: all 0.5s ease;
  -moz-transition: all 0.5s ease;
  -webkit-transition: all 0.5s ease;
  -o-transition: all 0.5s ease;
}
.jk-story ul li a {
  display: block;
  height: 100%;
}
.jk-story ul .story-content {
  width: 100%;
  height: 130px;
  background: #fff;
  position: relative;
  padding-top: 40px;
}
.jk-story ul .story-content > span {
  display: inline-block;
  width: 60px;
  height: 20px;
  line-height: 20px;
  color: #fff;
  position: absolute;
  top: 8px;
  left: 50%;
  margin-left: -30px;
  background: #f88;
  font-size: 12px;
  text-align: center;
}
.jk-story ul .story-content p {
  height: 90px;
  overflow: hidden;
  font-size: 12px;
  color: #555;
  line-height: 20px;
  padding: 0 32px;
  text-align: justify;
}
.jk-story ul .story-info {
  height: 70px;
  padding-left: 95px;
  padding-top: 10px;
  position: relative;
  background: #fafafa;
}
.jk-story ul .story-info img {
  position: absolute;
  top: 10px;
  left: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
}
.jk-story ul .story-info {
  height: 70px;
  padding-left: 95px;
  padding-top: 10px;
  position: relative;
  background: #fafafa;
}
.jk-story ul .story-info p {
  font-size: 12px;
  color: #555;
  height: 24px;
  line-height: 24px;
  overflow: hidden;
  text-align: left;
  padding: 0;
}
.jk-story ul .story-info span {
  display: block;
  height: 24px;
  line-height: 24px;
  color: #999;
  font-size: 12px;
  text-align: left;
}
.jk-story .story-container .story-arrow-left {
  display: none;
  width: 20px;
  height: 40px;
  position: absolute;
  top: 50%;
  left: 0;
  margin-top: -20px;
  z-index: 2;
  cursor: pointer;
  background: url(../img/left.png) no-repeat center;
  background-size: 20px 40px;
}
.jk-story .story-container .story-arrow-right {
  display: none;
  width: 20px;
  height: 40px;
  position: absolute;
  top: 50%;
  right: 0;
  margin-top: -20px;
  z-index: 2;
  cursor: pointer;
  background: url(../img/left.png) no-repeat center;
  background-size: 20px 40px;
  transform: rotate(180deg);
  -ms-transform: rotate(180deg);
  -webkit-transform: rotate(180deg);
  -o-transform: rotate(180deg);
  -moz-transform: rotate(180deg);
}
.story-container:hover .story-arrow-right,
.story-container:hover .story-arrow-left {
  display: block;
}
```

注意：在编写每个模块的时候我们都会以最外层的 id 或者 class 为前缀，避免和其他模块的样式产生冲突。 在开始编程之前要在团队内部约定好每个模块的名称和代码风格等。

## 4. 其他模块开发

剩下的模块有 `：min-banner` 模块、最新课程模块、职业方向模块、知识体系模块、合作企业模块。虽然模块的内容展示都不一样，但大致的模块结构是一样的。都是无序列表的浮动排列，有的是三列、有的四列。

在这里我们以最新课程模块为例，进行讲解：

![img](https://one-assets.jiker.com/simditor/2019/1218/R8s2mMmnBC0bqUkS16DDMcb0pHYMC8miwnw2Fa9v.png)

有一个可以和其他模块公用的标题

四个内容块的排列，内容模块包含了图片、标题及标签（等级|课程数量）

那么对应到 HTML 应该是什么呢？

我们来看下代码先：

```
<!-- jk-uptodate -->
<div class="jk-uptodate">
	<h2>最新课程</h2>
	<ul>
	  <li>
		<a href="#"><img src="img/ke.png" />
				<p class="uptodate-title">架构设计专项课程之异步化架构设计</p>
				<p class="uptodate-info">高级<span>|</span>6门课</p>
		</a>
	 </li>
	 <li>
		<a href="#"><img src="img/ke.png" />
				<p class="uptodate-title">架构设计专项课程之异步化架构设计</p>
				<p class="uptodate-info">高级<span>|</span>6门课</p>
		</a>
	 </li>
         <li>
			<a href="#"><img src="img/ke.png" />
				<p class="uptodate-title">架构设计专项课程之异步化架构设计</p>
				<p class="uptodate-info">高级<span>|</span>6门课</p>
			</a>
		</li>
		<li>
			<a href="#"><img src="img/ke.png" />
				<p class="uptodate-title">架构设计专项课程之异步化架构设计</p>
				<p class="uptodate-info">高级<span>|</span>6门课</p>
			</a>
		</li>
	</ul>
</div>
<!-- end jk-uptodate -->
```

用 H2 做为标题，ul 无序列表进行排序图片和内容包含在 `<a>` 标签内便于点击，用 `<p>` 标签写课程介绍 `<span>` 标签用来实现等级和课程数量。

我们再看下 css 怎么写：

```
/* jk-update */
.jk-uptodate {
    position: relative;
    width: 1000px;
    margin: 10px auto 0;
}
.jk-uptodate h2 {
    line-height: 60px;
    height: 60px;
    text-align: left;
    font-size: 18px;
    color: #333;
}
.jk-uptodate li {
    display: inline-block;
    vertical-align: top;
    width: 235px;
    height: 240px;
    background: #fff;
    margin-right: 14px;
}
.jk-uptodate li:nth-child(4n) {
    margin-right: 0;
}
.jk-uptodate li:nth-child(n+5) {
    margin-top: 14px;
}
.jk-uptodate li>a {
    display: block;
    width: 100%;
    height: 100%;
}
.jk-uptodate img {
    display: block;
    height: 157px;
}
.jk-uptodate .uptodate-title {
    padding: 10px 15px 0;
    font-size: 13px;
    color: #333;
    line-height: 18px;
    height: 46px;
    margin-bottom: 4px;
    overflow: hidden;
    text-align: justify;
}
.jk-uptodate .uptodate-info {
    font-size: 12px;
    line-height: 22px;
    height: 22px;
    overflow: hidden;
    color: #999;
    padding-left: 15px;
    text-align: justify;
}
```

css 部分非常的朴实无华，实在没什么好看的，但有一点需要强调要下，我们在编写代码的时候扩展性是必须要考虑的。比如我们当我们的课程数学超过 4 个的时候怎么处理? 我们可以通过 css 的伪类来达到页面调整的目的。 这里我们需要重点看下：

```
.jk-uptodate li:nth-child(4n) {
    margin-right: 0;
}
.jk-uptodate li:nth-child(n+5) {
    margin-top: 14px;
}
```

也就是说当我们的课程是第 4、8、12……的时候，右外边距为 0。

从第 5 个开始，上外边距都是 14px。

由于其他几个模块和最新课程模块非常类似，我们就不一一进行讲解。

### Flex 弹性布局

Flex 是 Flexible Box 的缩写，意为“弹性布局”，用来为盒状模型提供最大的灵活性。

> Flex 布局教程：语法篇：http://www.ruanyifeng.com/blog/2015/07/flex-grammar.html

为了掌握更多的布局技巧，我们在处理职业模块开发的时候特意使用 Flex 弹性布局来进行开发。页面结构不变，我们来先下职业部分的 css 关键样式：

```
.zhiye ul{
    display: flex;
    justify-content:flex-start;
	flex-wrap:wrap;
}
.zhiye ul li {
	flex-grow:1;
    position: relative;
    vertical-align: middle;
    display: inline-block;
	margin: 8px 4px 0px 4px;
    padding-top: 15px;
    text-align: center;
    height: 150px;
	width:192px;
    background: #fff;
}
```

首先我们给职业模块最外围的 ul 定义了 `display:flex;` 如果要考虑到低版本浏览器和其他浏览器的兼容行还要加上`-webkit,-moz,-o` 等，事实上目前浏览器对 css3 的支持已经非常不错了。在这里我们将省略兼容的写法，让我们的代码看起来更纯粹一些。

当我们为容器设置 为 flex 以后他里面的所有子元素将自动成为 flex 弹性盒子的成员。

```
flex-wrap:wrap;
```

的意思是允许换行。flex-wrap 还有其它值，大家可以在教程提供的外部链接中查看到，不一一介绍了。

```
justify-content:flex-start;
```

justify-content 属性定义了元素在 X 轴上的对齐方式。flex-start 是默认值，左对齐，其实可以省略。

```
flex-grow:1;
```

flex-grow 默认为 0，即使父元素有剩余空间也不变大，如果是 1 则变大，在这里我们用的是 1。

我们看下效果：

当宽度是 192px 的情况下，每行可排列 5 个项目

![img](https://one-assets.jiker.com/simditor/2019/1218/Q1nOFisVenLFDq8YELIhCAIfieaV0zlQFcLzVaCO.png)

当我们把宽度调整为 200 以后，有两个项目被挤到下面去了，样式会变成这样：

![img](https://one-assets.jiker.com/simditor/2019/1218/fiA0VS5AzzHioKNnppOyPne4TpVdiD5aRcpa4cAU.png)

这就是 flex-grow：1 的作用。

弹性布局是 css3 新增的特性。用处非常广泛，大家需要多加练习和使用。

浮动布局和弹性布局各有千秋，具体使用哪个更好，要根据业务场景来选择，就想眼镜一样，你总会知道什么需要它。

# 创新招募区信息展示板

## 1. 使用 Vue-CLI 新建项目

### 1- 使用 vue-cli 创建项目

同学们需要首先打开命令行，定位到某文件夹，比如 D:/projects 或者~/projects，然后打开命令控制台，运行命令。在命令控制台下运行：

```
vue create innovation-table
```

> 注：在 window 系统下，一个在当前文件路径下快速打开控制台的方法，选中文件夹导航输入 cmd，然后回车：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/pLdeTY4nZS7ZSInA9ZsahmigjeZFhWzei3jdqQvA.gif)

随后 Vue-CLI 会提示选择一个 preset，在这里我推荐大家选择 Default，同时选择 Vue 2：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/Buqwwhop8KqppjAOd74BREos3HEIQzi3nvM9F4kI.png)

这样 Vue-CLI 会自动帮我们创建一个项目文件夹，名字叫做 innovation-table，里面包含这样一些文件：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/WVLdhz96OQndVZxUN8fMmWr9RV3o5ecGr4eAPeks.png)

关于 Vue-CLI 的详细文档，请查看这里，**[介绍 | Vue CLI](https://cli.vuejs.org/zh/guide/)**。

### 2- 运行 Vue 项目

Vue-CLI 创建完项目后，我们可以通过命令来运行项目，验证项目是否能成功运行。

```shell
cd innovation-table
npm run serve
```

npm run serve 是调用 package.json 中 scripts 下面的 serve 命令。然后我们可以在 Google Chrome 浏览器中，访问 http://localhost:8080，接下来就会看到 Vue 的欢迎页面，恭喜你已经成功运行了项目。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/ZDsRzeHsSG7AqVHSej5oMXUreImht82Yr20Z5RTm.png)

## 2. 安装 element-ui

### 1- 安装 Element-UI、Vue-router 和 json-server

使用以下命令安装：

```
npm install element-ui axios vue-router json-server faker --save
```

会报错提示：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/VyFI82UW8RvrXWdiD0LPknVPokWxsRSHZOqUlRlI.png)

这是因为默认安装的 vue-router 版本高导致的，可以将上述安装命令修改为：

```
npm install element-ui axios vue-router@3.2.0 json-server faker --save
```

就可以正常安装了。检查 package.json 文件，发现增多相关的依赖包：

```
"dependencies": {
    "axios": "^0.27.2",
    "core-js": "^3.6.5",
    "element-ui": "^2.15.8",
    "faker": "^6.6.6",
    "json-server": "^0.17.0",
    "vue": "^2.6.11",
    "vue-router": "^3.2.0"
  }
```

运行 npm run serve。正常运行表明安装成功。

## 3. 构建展示板页面

### 1- 构造系统的路由结构

在上一步骤中我们已经成功创建了项目的基本结构并运行，在此步骤中开始构建系统，打开 main.js，删除所有内容之后再添加以下代码：

```
import Vue from 'vue'
import VueRouter from 'vue-router'
import axios from 'axios'
import ElementUI from 'element-ui'
import App from './App'
import DisplayTable from './components/DisplayTable'
import 'element-ui/lib/theme-chalk/index.css'

Vue.use(VueRouter)
Vue.use(ElementUI)
Vue.config.productionTip = false
Vue.prototype.$http = axios

const routes = [
  { path: '/', redirect: '/index' },
  { path: '/index', component: DisplayTable }
]


const router = new VueRouter({ routes })

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
```

以上代码分别引入 vue、引入 vue-router 插件、引入 axios、引入 element-ui 还有引入 element-ui 样式。请注意其中的 Vue.use 的写法，这是通过全局方法 Vue.use() 使用插件：包括 elment-ui 和 vue-router，它需要在你调用 new Vue() 启动应用之前完成。

Vue.config.productionTip 设置为 false 表示生产环境 vue 不会给出提示。之后将 axios 绑定赋值给`$http`，这样就可以直接通过`this.$http`访问到`axios`。

代码中的 routes 部分就是本系统将要构造的前端路由，我们使用了 vue-router 来创建该路由，将系统的首页映射到我们的组件 DisplayTable 之上，vue-router 的具体使用方法请参照：[Vue Router](https://router.vuejs.org/zh/)。

### 2- 创建新的展示板首页组件 DisplayTable.vue

在 components 目录下新建 DisplayTable.vue 文件，添加以下代码：

```
<template>
  <el-container>
    <el-header>
      <h1>创新招募信息展示板</h1>
    </el-header>
 </el-container>
</template>
<script>
export default {
  name: "DisplayTable",
  data() {
    return {};
  }
}
</script>
<style></style>
```

这就是 Vue 中组件的基本结构，一共由三部分组成：Template (HTML)、JS、Style (CSS)，和普通的`HTML/CSS/JS`类似，这三部分组成了一个基本组件。

### 3- 将 App.vue 与新建的组件连接

打开 App.vue 文件，修改为以下代码：

```
<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<style>
#app {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', '微软雅黑', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
```

请注意其中 `<router-view>` 部分，该标签相当于一个占位符，当 url 匹配到路由表时会自动将这个占位符替换为在路由表中定义好的组件，详情请参考 ：[API 参考 | Vue Router](https://router.vuejs.org/zh/api/#router-view)。该任务完成后页面会变为：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/cASptQI1tgbF0XrCQt33iSaT33CTygIe9jaCzw3i.png)

## 4. 完成项目信息列表组件

### 1- 在 assets 目录下创建 db.js 文件

内容如下：

```js
const faker = require("faker");
faker.locale = "zh_CN";

module.exports = () => {
  const data = { projects: [] };
  for (let i = 0; i < 20; i++) {
    const item = {
      id: faker.random.number(),
      name: faker.name.jobTitle(),
      submitter: `${faker.name.firstName()}${faker.name.lastName()}`,
      department: faker.commerce.department(),
      description: faker.lorem.sentence(),
      expectation: faker.lorem.words(),
      assignee: `${faker.name.firstName()} ${faker.name.lastName()}`,
    };
    data.projects.push(item);
  }
  return data;
};
```

faker.js 是一个开源工具库，可以帮助我们生成一些随机数据。上面随机了一个对象，其 projects 有 20 条数据。

### 2- 在命令行里启动 json-server

打开控制台，进入项目根目录下，运行命令：

```
npx json-server ./src/assets/db.js
```

在这里给大家介绍一个新的命令 npx，npx 是用来帮助我们运行 npm 安装包中的命令的，它和 npm 还是有区别的，千万不要搞混了。**[npm 和 npx 有什么区别? - 知乎](https://www.zhihu.com/question/327989736)**。执行之后会开启一个后端服务，前端可以通过下述地址访问。运行成功后截图：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/In7rWYcV3TBhbEZHn69l18f9ji0KdhV6HgBDk4Sy.png)

### 3- 在组件中调用 json-server 后端请求数据

打开 DisplaTable.vue 文件，修改 `<script></script>`中的代码，修改为如下代码块：

```
export default {
  name: "DisplayTable",
  data() {
    return { projects: []};
  },
  async created() {
    const response = await this.$http.get("http://localhost:3000/projects");
    this.projects = response.data;
  }
}
```

created 方法中的内容即是我们使用 axios 库向 json-server 请求数据的部分，`async/await` 是 JavaScript 中的关键字，主要为了解决异步请求的代码嵌套问题，请参考：

**[优雅的异步处理 - 学习 Web 开发 | MDN](https://developer.mozilla.org/zh-CN/docs/Learn/JavaScript/Asynchronous/Promises)**

**[vue 中使用 async 和 await 解决异步](https://zhuanlan.zhihu.com/p/72817372)**

### 4- 使用 Elemen-UI 的表格组件完成数据的展示

还是在 DisplayTable.vue 文件中，编辑 `<Template>`部分，添加以下内容：

```
<template>
  <el-container>
    <el-header>
      <h1>创新招募信息展示板</h1>
      <el-main>
        <el-table
          :stripe="true"
          :border="true"
          :data="projects"
          style="width: 100%"
        >
          <el-table-column label="项目编号" prop="id"></el-table-column>
          <el-table-column label="项目名称" prop="name"></el-table-column>
          <el-table-column label="提交人" prop="submitter"></el-table-column>
          <el-table-column label="部门" prop="department"></el-table-column>
          <el-table-column
            label="项目描述"
            prop="description"
          ></el-table-column>
          <el-table-column
            label="预期成果及收益"
            prop="expectation"
          ></el-table-column>
          <el-table-column label="指派给" prop="assignee"></el-table-column>
          <el-table-column label="操作" align="center">
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="primary"
                @click="openDetailPage(scope.row)"
                >我有方案</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-main>
    </el-header>
  </el-container>
</template>
<script>
export default {
  name: "DisplayTable",
  data() {
    return { projects: [] };
  },
  methods: {
    openDetailPage(){
    }
  },
  async created() {
    const response = await this.$http.get("http://localhost:3000/projects");
    this.projects = response.data;
  }
}
</script>
```

`<el-main>` 也是来源于 Element-UI 的组件，主要用于布局，意思是该部分为页面展示的主要内容：**[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/container)**

`<el-table>` 就是负责展示整个表格的主要组件，`:data="projects"` 就是对应 `<script>` 中从后端请求返回的 projects，`:data` 是 Vue 中的数据和展示双向绑定的写法，关于 Table 组件和双向绑定的知识请参考：

**[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/table#table-methods)**

该任务完成后页面大致展示如下：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/Tm16tLFOuZbh69thmTB9EsQdGJGz5AO3uWxwKSC6.png)

## 5. 完成项目搜索组件

### 1- 使用 Element-UI 创建搜索组件

打开 DisplayTable.vue 组件，增加如下代码：

```
<template>
  <el-container>
    <el-header>
      <h1>创新招募信息展示板</h1>
      <el-row class="search-container">
        <label>项目名称: </label>
        <el-input
          class="search-input"
          label="项目名称"
          v-model="searchKey"
          placeholder="请输入搜索关键字"
        />
        <el-button type="primary" round @click="search">搜索</el-button>
      </el-row>
      <el-main>
        ...
      </el-main>
    </el-header>
  </el-container>
</template>

<style scoped>
.search-container {
    text-align: left;
    margin-left: 20px;
}
.search-container > div {
    width: 400px;
}
</style>
```

其中 `<el-row>` 来自于 Element-UI 组件库，主要是为了排版目的使用，可以将其中被包含的元素按行排列并进行自动伸缩。

`<el-input>` 即是我们添加的搜索组件，其本质就是一个 Input 输入框，使用 v-model 和组件内提前定义好的 this.searchKey 进行了双向绑定，以便在用户进行输入时同时更新组件内 this.searchKey 的值。

`<el-button>` 同样来自于 Element-UI，提供了丰富的按钮样式供我们选择，只要改变 round type 等属性关键字即可实现不同的效果，`@click="search"` 是我们绑定在元素上的方法，对应组件中定义的 search 实现。

该步骤完成之后页面截图大致如下：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/1xATfTryY5314TJ8LqFTCCWwv7KswT0GfUtDUF3h.png)

### 2- 添加搜索事件，完成数据过滤和展示

完成上一步之后命令行中会提示一个错误，是由于没有在组件中找到 search 这个方法，打开 DisplayTable.vue，在 `<script>`中添加以下代码：

```
data() {
  return { projects: [], searchKey: "", replicas: [] };
},
methods: {
  search: function() {
    if (this.searchKey.trim().length === 0) {
      this.projects = this.replicas
    } else {
      this.projects = this.projects.filter(item => item.name.indexOf(this.searchKey) > -1)
    }
  }
}
```

methods 将被混入到 Vue 实例中。可以直接通过 VM 实例访问这些方法，或者在指令表达式中使用，方法中的 this 自动绑定为 Vue 实例，我们在 Template 中定义的方法都会写在 methods 中。

data 的返回值中 projects 对应表格数据，searchKey 对应搜索关键字，replicas 是为了存储初始 projects 的值，因为 search 方法会修改 this.projects，因此当清空搜索关键字之后我们需要用事先保存的值来恢复 this.projects 的值。replicas 的使用相关代码：

```
async created() {
    const response = await this.$http.get("http://localhost:3000/projects");
    this.projects = response.data
    this.replicas = response.data
  }
```

搜索功能截图如下：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/EVfYA2MdC0XTbQbYWBOnRh1yLz196fL6mqcF9ehc.png)

## 6. 实现项目信息列表组件的分页

### 1- 增加分页组件

打开 DisplayTable.vue，添加如下代码：

```
<el-main>
   ...
</el-main>
<el-footer>
  <el-pagination
    :page-size="10"
    layout="total, prev, pager, next"
    :total="total"
  />
</el-footer>
```

`<el-pagination>` 是 Element-UI 提供的分页组件，其中 page-size 表示每页显示数据的数量，layout 规定展示 Pagination 组件的哪些部分，total 显示数据的总条数，Pagination 组件的具体用法请参考：[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/pagination)。同时 total 要在 data 中添加：

```
data() {
    return { projects: [], searchKey: "", replicas: [], total: 0 };
}
```

### 2- 增加发送后端请求的 API 格式

添加分页之后，我们需要在 Table 上绑定分页的数据，添加如下数据：

```
methods: {
  async handlePageClick(page) {
    const response = await this.$http.get(`http://localhost:3000/projects?_page=${page}&_limit=10`);
    this.projects = response.data;
  }
}
```

> 注：json-server 可以通过参加分页的参数将请求数据分页。[参考：json-server](https://www.npmjs.com/package/json-server)

这就是点击上一页/下一页之后需要向后端发送的请求，要求发送请求页数（page）和每页显示数量。

同时优化首次加载页面数据展示条数：全部数据最多展示数据 10 条。

```
async created() {
    const response = await this.$http.get("http://localhost:3000/projects");
    const data = response.data
    this.total = data.length
    this.projects = data.slice(0, 10)
    this.replicas =  data.slice(0, 10)
  }
```

分页效果预览：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/QZdmkzecRJVoJD8m8U6Nj0wiWHHiLEY5q3Uvnvrd.png)

## 7. 完成项目详细信息页面并实现页面跳转

### 1- 建 ProjectDetail 组件

在 components 目录下新建文件 ProjectDetail.vue，修改为如下代码：

```
<template>
  <el-container class="detail-form-container">
    <el-header><h1>项目具体信息</h1></el-header>
  </el-container>
</template>

<script>
export default {
  data() {
    return {
    }
  }
};
</script>
```

### 2- 点击表格中每一行的“我有方案”后页面能够跳转至 detail 组件

打开 DisplayTable.vue 文件，写 openDetailPage 方法，代码如下：

```
<script>
export default {
  name: "DisplayTable",
  ..
  methods: {
    openDetailPage(row) {
      this.$router.push({
        path: `/projects/${row.id}`,
        params: { id: row.id },
      });
    },
    ...
};
</script>
```

该方法利用绑定在 main.js 里的 VueRouter 实例对象进行路由跳转，但此时我们还没有这样一个路由规则：`/projects/:id`，以及对应的要显示的组件定义，因此我们需要在 main.js 里添加一条新的路由规则，打开 main.js 添加以下代码：

```
const routes = [
  ...
  { path: '/projects/:id', component: ProjectDetail }
]
```

即可将我们已经添加的 ProjectDetail.vue 和这个新的路由规则对应起来，projects/:id 中的 :id 并不指代具体名称，而是表示一个占位符，意思是任何符合 :id 规则的字符串、数字、字符串+数字组合都匹配这个规则。

该步骤完成后页面大致显示如下：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/FlvmkLbCm85l3574EppfsLyXgkSWLiKyCCkgJvzD.png)

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/cNe0BGDp4pBfp8JzlfngYLHQ0JVdfcnZD5keZl7P.png)

### 3- 在 detail 组件中访问后端结构获取项目的详细信息

跳转到 Detail 组件之后我们需要根据项目编号请求具体的某个项目的数据，在 ProjectDetail.vue 中添加以下代码：

```
<script>
export default {
  data() {
    return {
      project: {
        id: 0,
        name: "",
        category: 0,
        description: "",
        expectation: "",
      }
    };
  },
  async created() {
    const id = this.$route.params.id;
    const response = await this.$http.get(
      `http://localhost:3000/projects/${id}`
    );
    this.project = { ...this.project, ...response.data };
  },
};
</script>
```

由于对应的路由规则是 projects/:id，因此我们可以获取对应的 ID，然后根据这个 ID 在后端查询相应的数据。

### 4- 在 detail 组件中利用 Element-UI 的 Form 组件及 Input 组件展示表格中具体被点击条目的详细数据

上一步完成之后我们已经拥有了后端返回的具体某一个项目的具体信息，现在需要显示出这些具体数据，并提供编辑和提交功能，打开 ProjectDetail.vue 文件，添加以下代码：

```
<template>
  <el-container>
    ...
    <el-form
      :model="project"
      :rules="rules"
      ref="project"
      label-width="120px"
      class="detail-form"
    >
      <el-form-item label="项目编号" prop="id">
        <el-input :disabled="true" v-model="project.id"></el-input>
      </el-form-item>
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="project.name"></el-input>
      </el-form-item>
      <el-form-item label="项目类别" prop="category">
        <el-radio-group v-model="project.category">
          <el-radio :label="0">我提我做</el-radio>
          <el-radio :label="1">我提你做</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="项目描述" prop="description">
        <el-input
          type="textarea"
          :rows="4"
          placeholder="请输入内容"
          v-model="project.description"
        ></el-input>
      </el-form-item>
      <el-form-item label="预期成果及收益" prop="expectation">
        <el-input
          type="textarea"
          :rows="4"
          placeholder="请输入内容"
          v-model="project.expectation"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="success" @click="back()">返回</el-button>
        <el-button type="primary" @click="submitForm('project')"
          >提交</el-button
        >
      </el-form-item>
    </el-form>
  </el-container>
</template>

<script>
export default {
  data() {
    return {
      project: {
        id: 0,
        name: "",
        category: 0,
        description: "",
        expectation: "",
      },
      rules: {}
    };
  },
  methods: {
    back() {
    },
    submitForm(formName) {
    }
  },
  ...
};
</script>
```

`<el-form>` 是 Element-UI 提供的表单组件，该表单组件提供了基本的数据绑定和验证规则定制化等基本功能，`:model="project"` 就可以将已经获取到的后端数据和表单绑定起来，`<el-form-item>` 是表单内的具体内容，每一条都需要对应 project 定义的具体属性，比如 name id description 等，关于表单的详细信息请参考：[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/form)。

此步骤完成后详情页面预览：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/d2XtDQkwBuqhwNanlRCUK38AeMaeBhE4DRroteYS.png)

### 5- 改动数据后提交数据并回到前一页面

上一步我们已经添加了一个可以编辑的表单，现在需要实现“返回”和“提交”功能，还是 ProjectDetail.vue 文件中，在`<script>` 中添加以下代码：

```
methods: {
  back() {
    this.$router.push('/')
  },
  submitForm(formName) {
    const id = this.$route.params.id;
    this.$refs[formName].validate(valid => {
      if (valid) {
        this.$http.put(`http://localhost:3000/projects/${id}`, this.project, {headers: {
          'Content-Type': 'application/json'
        }}).then(() => {
          this.$router.push('/');
        });
      } else {
        console.log("error submit!!");
        return false;
      }
    });
  }
}
```

back 和 submitForm 方法对应 “返回” 和 “提交” 两个按钮的点击事件，back 利用 VueRouter 实现返回到首页的方法，submitForm 稍微复杂一些，请先忽略被注释的部分，`this.$http.post` 是发送请求数据到后端进行提交，然后 router 返回首页，post 请求请参考以下内容：[POST - HTTP | MDN](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Methods/POST)。

## 8. 完成项目详细信息具体字段并进行前端验证

### 1- 利用 Element-UI 的 Form 组件添加验证

Element-UI 的 Form 组件已经提供了完善的验证机制，我们需要完成一些设置来完善表单的验证功能，根据 **[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/form)** 提供的 Form Attributes 列表：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/Qg8IPz7nWcOeNikv9U3qjNCoXg9FKYLRc2Nfr9a1.png)

其中 rules 对应了我们自己设置的验证规则，将上一步注释的代码全部打开，并编辑 `<script>` 中的内容：

```
data() {
  return {
    project: {
        id: 0,
        name: "",
        category: 0,
        description: "",
        expectation: "",
    },
    rules: {
      name: [
        { required: true, message: "请输入项目名称", trigger: "blur" }
      ],
      description: [
        { required: true, message: "请输入项目描述", trigger: "blur" }
      ],
      expectation: [
        { required: true, message: "请输入内容", trigger: "blur" }
      ]
    }
  };
}
```

rules 就是我们自己定义的验证规则，required 意思是该字段必须输入，message 代表验证失败之后要显示的 “错误消息”，trigger 表示触发规则的行为，此处的 blur 意思是焦点离开 input 之后立即触发验证，具体请参考：**[Element - The world’s most popular Vue UI framework](https://element.eleme.io/#/zh-CN/component/form#zi-ding-yi-xiao-yan-gui-ze)**。

表单验证触发效果如下：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/M9fzXVvvrmtFDUC211V9RZYDX33hfs9lSj91ceoO.png)

# 移动端项目

## 1. 项目概览

我们主要通过 HTML+CSS+JavaScript 技术，带领你开发信用卡积分兑换商城首页移动端的业务需求，效果图如下。我们的成果是完成页面的静态效果，要求尽可能 1：1 还原，数据不要求从服务端获取，但要求达到不同移动端设备都能适配的效果，且不同移动端设备预览效果差别不要过大。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/JWUAiWKaOWhH297ZnWWYw6alY8jDucP727VC0ufB.png)

我们将借助 GitHub 和 Git 管理代码，借助 VScode 开发，通过这个项目让你快速理解前端开发工程师的主要工作及操作流程，进而快速上手工作。

## 2. 分析业务需求及标注

### 2-1 分析业务需求

单从效果图可以看出这是一个移动端的开发需求，如果不确定这点，你可以在实际工作中直接问问设计人员或者产品。移动端需求首先需要考虑的是适配问题，适配不同移动端终端。

**1.vh/vw**

vw 是相对单位，1vw 表示屏幕宽度的 1%，1vh 表示屏幕高度的 1%。

**2.rem**

rem 是相对根元素字体的尺寸大小，比如根元素 HTML 的 font-size 为 100px，那么 1rem 也就是 100px。

**3.媒体查询**

使用@media 检测屏幕尺寸，然后调整页面元素尺寸大小的方案。

本项目采用的是 rem 方案。rem 相对其他两者是使用比较广泛的方案，rem 的兼容性高于 vh/vw 方案，精细度又高于媒体查询方案，你还可以进一步了解各个方案更多的优劣对比。

### 2-2 标注

这里我们将设计稿作为初始化尺寸，之后在此基础上进行适配调整。设计人员选择 iPhone6 作为基准设计尺寸。

标注的是 css 像素，标注的对象是视觉稿的设计稿。最初设计提供的是 1500\*3928 的设计稿，这是设计人员出于便于设计的需要放大的结果，我们管这版设计稿叫放大版。因为 iPhone 6 设备像素比是 2，所以实际视觉稿为 1500/2=750px，即将设计稿同比缩小二分之一，缩小之后的稿件就是设计稿的开发版，之后在这个基础上进行标注，之后进行开发。开发背后的逻辑参考：[使用 Flexible 实现手淘 H5 页面的终端适配 · Issue #17 · amfe/article](https://github.com/amfe/article/issues/17)。

标注结果是设计完成的或者在实际工作当中由第三方的标注平台或者标注工具完成。

## 3. 构建主体页面

### 3-1 分析页面 HTML 结构

在项目下创建 index.html。移动端业务需要保证布局视口等于视觉视口等于理想视口，同时避免用户缩放，参考：[布局视口，视觉视口，理想视口](https://zhuanlan.zhihu.com/p/427507738)。因此，需要进行以下设置：

```
<meta name="viewport" content="width=device-width, initial-scale=1.0,maximum-scale=1,user-scalable=no">
```

这里将效果图分成三部分：头部、内容区和底部。

- 头部：头部包括标题和标题下的幻灯片。
- 内容区：内容区包括图标导航和积分兑换套餐。
- 底部：固定底部导航栏。

划分效果图：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/eM30S0A9zycg8ytxHnIF52Vtwbcdk3kdavk84Giu.png)

综上得出页面大概的 HTML 结构：

```
<header class="header">
    <h2></h2>
    <img class="header-banner">
</header>
<main class="content">
    <div class="content-nav"></div>
    <div class="content-goods"></div>
</main>
<footer class="footer">
</footer>
```

### 3-2 各部分开发

到这里已经进入了开发阶段，开发阶段开发依据是任务 2 中提到的设计稿的开发版。首先添加基础样式：

```
* {
    margin: 0;
    padding: 0;
}
```

目的是将不同浏览器的 margin 和 padding 打平，之后人为统一设置。其次添加背景图样式：

```
body {
    background: url(./imgs/blurcolor@2x.png) no-repeat no-repeat;
    background-size: cover;
}
```

`background-size: cover`把背景图片放大到适合元素容器的尺寸，图片比例不变，但是要注意，超出容器的部分可能会裁掉。

在进行各部分开发之前，需要学习一个知识点：如何在电脑端打开移动端预览效果。首先是打开浏览器的开发者工具。Window 系统可以右键网页，之后点击最后一项的检查即可；还可以直接按组合键：`alt + shift + i`。打开之后，选择开发者工具左上角的移动端图标即可，即可浏览当前网页的移动端效果。

#### 3-2-1 开发头部

头部 HTML 代码：

```
<header class="header">
    <h2>信用卡积分兑换商城</h2>
    <img class="header-banner" src="./imgs/banner@2x.png">
</header>
```

头部 CSS：

```
.header-banner {
    width: 100%;
}

.header h2 {
    height: 110px;
    text-align: center;
    line-height: 110px;
    font-size: 37px;
}
```

**预览效果如下图：**

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/QgmzH1DLmdmRQelDMdWGmk7ohIt6uk4EoRhFv4Pl.png)

#### 3-2-2 开发内容区

头部内容的图标导航和积分兑换套餐均采用弹性盒子布局，也即 display:flex。具体开发中，四个图标一行，均匀分布在一行上。积分兑换套餐竖向列举，每个之间竖向有一定间距；在实际最终的效果上还会加上无限加载效果。

HTML

```
<main class="content">
    <div class="content-nav">
        <div class="item">
            <div class="unit">
                <img src="./imgs/编组@2x.png">
                <span>本卡专区</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(2).png">
                <span>汽车用品</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(4).png">
                <span>潮流数码</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(6).png">
                <span>户外运动</span>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/编组@2x(1).png">
                <span>箱包饰品</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(3).png">
                <span>摄影器材</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(5).png">
                <span>电子礼券</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(7).png">
                <span>全部商品</span>
            </div>
        </div>
    </div>
    <div class="content-goods">
        <div class="item">
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x.png">
                <p>Galaxy Z系列 5折券</p>
                <p>50积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(2).png">
                <p>Galaxy Note20系列</p>
                <p>10000积分</p>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(1).png">
                <p>Galaxy Note10系列</p>
                <p>80积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(3).png">
                <p>Galaxy Note20系列</p>
                <p>50积分</p>
            </div>
        </div>
    </div>
</main>
```

CSS

```
.content {
    padding-bottom: 200px;
}

.content .content-nav {
    padding: 48px;
}

.content .content-nav .item {
    display: flex;
    justify-content: space-between;
}

.content .content-nav .item+.item {
    margin-top: 48px;
}

.content .content-nav .item .unit {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.content .content-nav .item span {
    margin-top: 20px;
    color: rgba(0, 0, 0, 0.65);
    text-align: center;
    font-size: 28px;
}

.content .content-goods {
    padding-left: 40px;
    padding-right: 40px;
}

.content .content-goods .item {
    display: flex;
    justify-content: space-between;
}

.content .content-goods .item .unit:first-child {
    margin-bottom: 22px;
}

.content .content-goods .item .unit {
    width: 324px;
    height: 432px;
    box-sizing: border-box;
    background: #FFFFFF;
    border-radius: 16px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 24px;
}

.content .content-goods .item .unit img {
    display: block;
}

.content .content-goods .item .unit p:first-of-type {
    margin-top: 24px;
    color: rgba(0, 0, 0, 0.85);
}

.content .content-goods .item .unit p:last-of-type {
    margin-top: 12px;
    color: #3642FF;
}

.content .content-goods .item .unit p {
    font-size: 28px;
}
```

**预览效果如下图：**

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/CQXnVxhULW74kIFGk69JRp9Dz9I0zMs4qQG1TCHE.gif)

上述预览效果是在屏幕尺寸 750，设备像素比为 2 下的效果。后面添加了自适应之后，你可以手动调整屏幕尺寸进而查看不同尺寸下的网页预览效果。当然也可以调整设备像素比值进行预览。

#### 3-2-3 开发底部

底部同样采用弹性盒子布局。同时底部固定在屏幕底部。

HTML

```
<footer class="footer">
    <div class="active">
        <img src="./imgs/Icon ／ ic_home@2x.png">
        <p>首页</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x.png">
        <p>分类</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x(1).png">
        <p>订单</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x(2).png">
        <p>我的</p>
    </div>
</footer>
```

CSS

```
.footer {
    width: 100%;
    position: fixed;
    bottom: 0;
    height: 100px;
    background: #FFFFFF;
    box-shadow: 0px -1px 8px 0px rgba(0, 0, 0, 0.06);
    display: flex;
    justify-content: space-around;
}

.footer div {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center
}

.footer div p {
    text-align: center;
    font-size: 24px;
    color: #000000;
}

.footer div.active p {
    color: #3642FF;
}
```

**预览效果如下图：**

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/HOKNkxnZVWU1txBNuY4PAEco6oedQfbHFFnFZNIj.png)

#### 总体预览效果

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/pSRLc8KRZPL3FQrgFEekfHfV6h0a2reNyzD41Tx5.gif)

#### 总参考代码

HTML

```
<header class="header">
    <h2>信用卡积分兑换商城</h2>
    <img class="header-banner" src="./imgs/banner@2x.png">
</header>
<main class="content">
    <div class="content-nav">
        <div class="item">
            <div class="unit">
                <img src="./imgs/编组@2x.png">
                <span>本卡专区</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(2).png">
                <span>汽车用品</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(4).png">
                <span>潮流数码</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(6).png">
                <span>户外运动</span>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/编组@2x(1).png">
                <span>箱包饰品</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(3).png">
                <span>摄影器材</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(5).png">
                <span>电子礼券</span>
            </div>
            <div class="unit">
                <img src="./imgs/编组@2x(7).png">
                <span>全部商品</span>
            </div>
        </div>
    </div>
    <div class="content-goods">
        <div class="item">
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x.png">
                <p>Galaxy Z系列 5折券</p>
                <p>50积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(2).png">
                <p>Galaxy Note20系列</p>
                <p>10000积分</p>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(1).png">
                <p>Galaxy Note10系列</p>
                <p>80积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/商品／单品-图片1@2x(3).png">
                <p>Galaxy Note20系列</p>
                <p>50积分</p>
            </div>
        </div>
    </div>
</main>
<footer class="footer">
    <div class="active">
        <img src="./imgs/Icon ／ ic_home@2x.png">
        <p>首页</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x.png">
        <p>分类</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x(1).png">
        <p>订单</p>
    </div>
    <div>
        <img src="./imgs/Icon-other@2x(2).png">
        <p>我的</p>
    </div>
</footer>
```

CSS

```
* {
    margin: 0;
    padding: 0;
}

body {
    background: url(./imgs/blurcolor@2x.png) no-repeat no-repeat;
    background-size: cover;
}

.header-banner {
    width: 100%;
}

.header h2 {
    height: 110px;
    text-align: center;
    line-height: 110px;
    font-size: 37px;
}

.content {
    padding-bottom: 200px;
}

.content .content-nav {
    padding: 48px;
}

.content .content-nav .item {
    display: flex;
    justify-content: space-between;
}

.content .content-nav .item+.item {
    margin-top: 48px;
}

.content .content-nav .item .unit {
    display: flex;
    flex-direction: column;
    justify-content: center;
}
```

## 4. 解决适配问题

### 4-1 **利用 rem 解决尺寸大小问题**

#### 4-1-1 初始化改造

在 750px 尺寸下，我们规定 html 元素字体大小为 100px，之后据此改为 css 样式中的尺寸大小。将 px 为单位的尺寸改为 rem 为单位。换算公式：现在所有的 px 尺寸除以 100 就为 rem 值。修改后的 css 样式：

```
* {
    margin: 0;
    padding: 0;
}

body {
    background: url(./imgs/blurcolor@2x.png) no-repeat no-repeat;
    background-size: cover;
}

.header-banner {
    width: 100%;
}

.header h2 {
    height: 1.1rem;
    text-align: center;
    line-height: 1.1rem;
    font-size: 0.37rem;
}

.content {
    padding-bottom: 2rem;
}

.content .content-nav {
    padding: 0.48rem;
}

.content .content-nav .item {
    display: flex;
    justify-content: space-between;
}

.content .content-nav .item+.item {
    margin-top: 0.48rem;
}

.content .content-nav .item .unit {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.content .content-nav .item .unit img {
    width: 1.12rem;
    height: 1.12rem;
}

.content .content-nav .item span {
    margin-top: 0.2rem;
    color: rgba(0, 0, 0, 0.65);
    text-align: center;
    font-size: 0.28rem;
    font-weight: 400;
}

.content .content-goods {
    padding-left: 0.4rem;
    padding-right: 0.4rem;
}

.content .content-goods .item {
    display: flex;
    justify-content: space-between;
}

.content .content-goods .item .unit:first-child {
    margin-bottom: 0.22rem;
}

.content .content-goods .item .unit {
    width: 3.24rem;
    height: 4.32rem;
    box-sizing: border-box;
    background: #FFFFFF;
    border-radius: 0.16rem;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0.24rem;
}

.content .content-goods .item .unit img {
    width: 2.76rem;
    height: 2.76rem;
    display: block;
}

.content .content-goods .item .unit p:first-of-type {
    margin-top: 0.24rem;
    color: rgba(0, 0, 0, 0.85);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.content .content-goods .item .unit p:last-of-type {
    margin-top: 0.12rem;
    color: #3642FF;
}

.content .content-goods .item .unit p {
    font-size: 0.28rem;
}

.footer {
    width: 100%;
    position: fixed;
    bottom: 0;
    height: 1rem;
    background: #FFFFFF;
    box-shadow: 0px -1px 8px 0px rgba(0, 0, 0, 0.06);
    display: flex;
    justify-content: space-around;
}

.footer div {
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
}

.footer div p {
    text-align: center;
    font-size: 0.24rem;
    color: #000000;
}

.footer div img {
    width: 0.48rem;
    height: 0.48rem;
}

.footer div.active p {
    color: #3642FF;
}
```

同时将 html 根元素的字体大小改为 100px：

```
<html lang="en" style="font-size:100px;">
...
</html>
```

预览如下：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/axsaDrSbOiYPZdj4duvRUnON9yICFA8YPDf9g8zM.gif)

#### 4-1-2 动态 js 自适应

上述改造只实现了屏幕尺寸为 750px 的情况。要想解决适配问题，需要满足当屏幕尺寸变大或者缩小时。html 字体大小动态改变，为了解决这个问题，这里使用 JavaScript 实现。引入如下代码：

```
(function (doc, win) {
    var docEl = doc.documentElement,
        resizeEvt = 'orientationchange' in window ? 'orientationchange' : 'resize',
        recalc = function () {
            var clientWidth = docEl.clientWidth;
            if (!clientWidth) return;
            docEl.style.fontSize = 100 * (clientWidth / 750) + 'px'; // 默认1:1时候是750
        };

    if (!doc.addEventListener) return;
    win.addEventListener(resizeEvt, recalc, false);
    doc.addEventListener('DOMContentLoaded', recalc, false);
})(document, window)
```

同时将其放在 head 结束标签的前面。这段代码的意思是：初始化的 DOMContentLoaded 执行 recalc 调整根元素字体大小，进而适配响应尺寸手机。如果在移动端触发 orientationchange 事件；如果在 Web 端，当屏幕尺寸变化时触发 resize。之后调整页面元素尺寸，适配屏幕尺寸变化。上述 750 是设计稿的初始宽度值，如果设计稿为 500 或者 375 可以将其改为对应值。

重要的是理解设计到开发的原理。初始值参照的是 1:1 设计稿的尺寸。

预览如下：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/jnbmV6gncYkVYq6erH8dmR91kZAL1HNJu7PkizMt.gif)

### 4-2 **利用 img 属性解决图片适配问题**

rem 解决了页面元素的尺寸变化，解决了主要的适配问题。但依然存在问题：不同设备像素比下采用同样尺寸的图片其视觉效果是不一样的，也就是实际不同手机下视觉效果不同统一。为了解决这个问题，这里采用 img 标签元素的属性 srcset 解决。参考：[img 标签-srcset 属性\_会做饭的技术男的博客-CSDN 博客\_img srcset](https://blog.csdn.net/u011927449/article/details/107444454)。

修改上述 HTML：

```
<header class="header">
    <h2>信用卡积分兑换商城</h2>
    <img class="header-banner" src="./imgs/banner@2x.png" srcset="./imgs/banner@2x.png 2x,./imgs/banner@3x.png 3x">
</header>
<main class="content">
    <div class="content-nav">
        <div class="item">
            <div class="unit">
                <img src="./imgs/unique@2x.png" srcset="./imgs/unique@2x.png 2x,./imgs/unique@3x.png 3x">
                <span>本卡专区</span>
            </div>
            <div class="unit">
                <img src="./imgs/car@2x.png" srcset="./imgs/car@2x.png 2x,./imgs/car@3x.png 3x">
                <span>汽车用品</span>
            </div>
            <div class="unit">
                <img src="./imgs/digital@2x.png" srcset="./imgs/digital@2x.png 2x,./imgs/digital@3x.png 3x">
                <span>潮流数码</span>
            </div>
            <div class="unit">
                <img src="./imgs/sport@2x.png" srcset="./imgs/sport@2x.png 2x,./imgs/sport@3x.png 3x">
                <span>户外运动</span>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/bag@2x.png" srcset="./imgs/bag@2x.png 2x,./imgs/bag@3x.png 3x">
                <span>箱包饰品</span>
            </div>
            <div class="unit">
                <img src="./imgs/photo@2x.png" srcset="./imgs/photo@2x.png 2x,./imgs/photo@3x.png 3x">
                <span>摄影器材</span>
            </div>
            <div class="unit">
                <img src="./imgs/card@2x.png" srcset="./imgs/card@2x.png 2x,./imgs/card@3x.png 3x">
                <span>电子礼券</span>
            </div>
            <div class="unit">
                <img src="./imgs/goods@2x.png" srcset="./imgs/goods@2x.png 2x,./imgs/goods@3x.png 3x">
                <span>全部商品</span>
            </div>
        </div>
    </div>
    <div class="content-goods">
        <div class="item">
            <div class="unit">
                <img src="./imgs/backz@2x.png" srcset="./imgs/backz@2x.png 2x,./imgs/backz@3x.png 3x">
                <p>Galaxy Z系列 5折券</p>
                <p>50积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/phone@2x.png" srcset="./imgs/phone@2x.png 2x,./imgs/phone@3x.png 3x">
                <p>Galaxy Note20系列</p>
                <p>10000积分</p>
            </div>
        </div>
        <div class="item">
            <div class="unit">
                <img src="./imgs/battery@2x.png" srcset="./imgs/battery@2x.png 2x,./imgs/battery@3x.png 3x">
                <p>Galaxy Note10系列</p>
                <p>80积分</p>
            </div>
            <div class="unit">
                <img src="./imgs/back20@2x.png" srcset="./imgs/back20@2x.png 2x,./imgs/back20@3x.png 3x">
                <p>Galaxy Note20系列</p>
                <p>50积分</p>
            </div>
        </div>
    </div>
</main>
<footer class="footer">
    <div class="active">
        <img src="./imgs/home@2x.png" srcset="./imgs/home@2x.png 2x,./imgs/home@3x.png 3x">
        <p>首页</p>
    </div>
    <div>
        <img src="./imgs/kindof@2x.png" srcset="./imgs/kindof@2x.png 2x,./imgs/kindof@3x.png 3x">
        <p>分类</p>
    </div>
    <div>
        <img src="./imgs/order@2x.png" srcset="./imgs/order@2x.png 2x,./imgs/order@3x.png 3x">
        <p>订单</p>
    </div>
    <div>
        <img src="./imgs/my@2x.png" srcset="./imgs/my@2x.png 2x,./imgs/my@3x.png 3x">
        <p>我的</p>
    </div>
</footer>
```

以上代码当设备像素比<=2，采用@2x也就是2倍图片；当设备像素比>2 采用@2x 也就是 3 倍图片。这主要考虑到大尺寸时候使用@1x 也就是 1 倍图失真严重。

### 4-3 **利用媒体查询解决背景图片适配问题**

这里采用媒体查询检测设备像素比然后修改背景图片，参考：[CSS 或 srcset 让浏览器自动切换 1X/2X/3X 图像 | 设计达人](https://www.shejidaren.com/css-device-pixel-ratio.html)，添加如下 CSS：

```
/* 如果设备像素大于等于2，则用2倍图 */
@media screen and (-webkit-min-device-pixel-ratio: 2),
screen and (min--moz-device-pixel-ratio: 2) {
    body {
        background: url(./imgs/blurcolor@2x.png) no-repeat no-repeat;
    }
}

/* 如果设备像素大于等于3，则用3倍图 */
@media screen and (-webkit-min-device-pixel-ratio: 3),
screen and (min--moz-device-pixel-ratio: 3) {
    body {
        background: url(./imgs/blurcolor@3x.png) no-repeat no-repeat;
    }
}
```

### 4-4 其他 rem 动态自适应方案

还可以使用阿里出的[GitHub - amfe/lib-flexible: 可伸缩布局方案]。但是目前官方已经指出可以放弃这种方案，建议使用 vh/vw 做自适应。

关于 vh/vw 自适应可以参考：[再聊移动端页面的适配*蜗牛不会跑~的博客-CSDN 博客*再聊移动端页面的适配](https://blog.csdn.net/weixin_39939012/article/details/80734727)。实质是单位转换的方式问题，rem 使用的 html 根元素大小变化，vh/wh 使用的是屏幕尺寸的变化。

### 4-5 代码优化

#### 4-5-1 优化 1px 边框问题

对于设备像素比不是 1 的 Retina 屏，1px 效果会被放大。添加如下 css，解决这个问题。

```
@media screen and(-webkit-min-device-pixel-ratio：2),
screen and (min--moz-device-pixel-ratio: 2) {
    .content .content-goods .item .unit {
        border: 0.5px solid rgba(0, 0, 0, 0.1);
    }
}

@media screen and(-webkit-min-device-pixel-ratio: 3),
screen and (min--moz-device-pixel-ratio: 3) {
    .content .content-goods .item .unit {
        border: 0.3333px solid rgba(0, 0, 0, 0.1);
    }
}
```

#### 4-5-1 设置最小尺寸

当屏幕尺寸很小时，虽然有自适应方案，但布局依然会变形，这时可以设置最小屏幕宽度，如果小于 320 不再缩小。修改 JavaScript：

```
(function (doc, win) {
    const docEl = doc.documentElement,
        resizeEvt = 'orientationchange' in window ? 'orientationchange' : 'resize',
        recalc = function () {
            let clientWidth = docEl.clientWidth;
            if (!clientWidth) return;
            // 如果小于320不在缩小
            clientWidth = clientWidth < 320 ? 320 : clientWidth
            docEl.style.fontSize = 100 * (clientWidth / 750) + 'px';
        };

    if (!doc.addEventListener) return;
    win.addEventListener(resizeEvt, recalc, false);
    doc.addEventListener('DOMContentLoaded', recalc, false);
})(document, window)
```

### 4-6 移动端预览

这里的移动端是荣耀 30 手机，当然其他手机也可以的。

首先通过已经安装的 npm 安装 anywhere 这个 nodejs 包。打开命令行控制台，输入`npm install anywhere -g`。anywhere 是一个可以在当前文件目录下开启 web 服务器的 nodejs 包。关于 anywhere 更多详情：[anywhere](https://www.npmjs.com/package/anywhere)。

之后在商城首页 html 文件所在文件夹下打开命令行控制台，输入 anywhere 9090，9090 是端口号。随即浏览器会打开新的 tab 窗口，之后打开开发者工具切换到移动端预览状态，之后访问我们的订单页面。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/P454IvoynqcQPuUbZrjpuVuySq6RnaqpnXzRBbpp.png)

> 注意：如果你的文件默认是 index.html，浏览器打开的就是这个文件；如果不是这个文件名，则需要手动切换，比如我的移动端页面为 mobile.html，所以我的访问地址为：http://192.168.1.3:9090/mobile.htm。

将你的这个地址发到手机上，通过微信、钉钉或者其他聊天工具，还可以手动在手机浏览器地址栏输入。为了保证打开这个网址时能够正确预览到页面，需要保证当前手机和电脑处于同一网络下，比如同一 wifi 下。手机微信打开后预览效果如下：

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/AftUhekHcuG26KjAFGSsrm83Xi5gLt7OXeXA040J.png)

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0615/admin/RWjIi62cVkhTgbRgKXoIEgAJhk6Nj4G9YSQfgAsa.png)

# 一体化审核平台项目

## 1. 项目概览

本项目以提升实际动手能力为核心，使用 Vue2、Vue Router、Element-ui 组件库、Axios 等搭建项目。

为了方便循序渐进学习，本项目拆分为 5 个任务：

任务 1：初始化 vue2 工程，安装 Element-ui、axios 等依赖

任务 2：封装 axios 使用拦截器拦截数据处理数据

任务 3: 开发一体化审核平台首页

任务 4：开发一体化审核平台流程待处理菜单

任务 5：优化项目管理平台

**各个任务之间的关联：**

创建项目是第一步，然后安装 Element-UI、Vue-router 和 axios 等依赖，以便后面开发使用。之后封装 axios，以便后面调用接口使用。这些准备好之后开始具体功能开发：开发首页、开发流程待处理菜单页。最后是整个项目的优化。

### 你将获得什么？

1. 学习创建 vue2 项目
2. 学习使用 vue 相关 Api
3. 学习 Element-ui
4. 学习 Axios 的封装以及 Mock 数据
5. 学习 Vue Router
6. 学习 Vue 项目优化

## 2. 封装 axios

### 2-1 封装各种常用 http 请求方法

在 src 目录下创建 config 文件夹，在 config 文件夹下创建 ajax.js 文件，写入下面代码：

```js
import axios from "axios";

const qs = require("qs");
/**
 * axios的get请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxGetData = (dataParams) => {
  return axios.get(dataParams.url, { params: dataParams.params });
};

/**
 * axios的delete请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxDeleteData = (dataParams) => {
  return axios.delete(dataParams.url, { params: dataParams.params });
};
/**
 * axios的post请求之一，用于上传文件
 * @param {*} dataParams
 * @returns
 */
export const ajaxPostFormData = (dataParams) => {
  return axios({
    method: "post",
    url: dataParams.url,
    data: dataParams.params,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

/**
 * delete的json数据请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxDeleteJson = (dataParams) => {
  return axios({
    url: dataParams.url,
    method: "delete",
    data: dataParams.params,
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
    },
  });
};

/**
 * post普通请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxPostData = (dataParams) => {
  return axios.post(dataParams.url, qs.stringify(dataParams.params));
};

/**
 * put的json请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxPutJson = (dataParams) => {
  const axiosConfig = {
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
    },
  };
  return axios.put(dataParams.url, dataParams.params, axiosConfig);
};

/**
 * post的json请求
 * @param {*} dataParams
 * @returns
 */
export const ajaxPostJson = (dataParams) => {
  const axiosConfig = {
    headers: {
      "Content-Type": "application/json;charset=UTF-8",
    },
  };
  return axios.post(dataParams.url, dataParams.params, axiosConfig);
};
```

备注：上述代码封装了常用的 http 请求：get、post、postJson 等等。

### **2-2 实现 axios 请求拦截器**

封装请求方法之后利用拦截器对请求错误请求进行处理，下面是请求拦截器。

```js
import axios from "axios";

/**
 * 全部请求拦截器处理
 */
const pendingRequests = new Map();
axios.interceptors.request.use(
  function (config) {
    const params = config.params || config.data;
    const requestKey = `${config.url}/${JSON.stringify(params)}&request_type=${
      config.method
    }`;
    if (pendingRequests.has(requestKey)) {
      config.cancelToken = new axios.CancelToken((cancel) => {
        // cancel(`重复的请求被主动拦截: ${requestKey}`)
      });
    } else {
      pendingRequests.set(requestKey, config);
      config.requestKey = requestKey;
    }
    return config;
  },
  function (error) {
    pendingRequests.clear();
    return Promise.reject(error);
  }
);
```

备注：上述代码对 axios 的请求做全局拦截。同时使用 Map 保存当前请求的 url，作为请求的唯一表示。如果前端发出相同请求，且上一次请求与本次一致，则取消当前请求。该设置可以有效防止前端重复发出的请求，也可以预防表单的重复提交。

### **2-3 实现 axios 响应拦截器**

下面是响应拦截器。

```js
import axios from "axios";
import { Message } from "element-ui";

const dealCode = (response) => {
  const code = response.data.code;
  if (code !== 200) {
    Message({
      message: response.data.msg,
      type: "warning",
    });
    return Promise.reject(response.data);
  }
  return response.data;
};

/**
 * 全局响应拦截器
 */
const pendingRequests = new Map();
axios.interceptors.response.use(
  (response) => {
    const requestKey = response.config.requestKey;
    pendingRequests.delete(requestKey);
    return dealCode(response);
  },
  (error) => {
    pendingRequests.clear();
    if (axios.isCancel(error)) {
      const message = error && error.response && error.response.data;
      Message({
        message: message || "接口或网络异常",
        type: "error",
      });
      return Promise.reject(error);
    }
    if (error) {
      Message({
        message:
          error.message === "Network Error" ? "接口或网络异常" : error.message,
        type: "error",
      });
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);
```

备注：上述代码对 axios 响应做了全局封装。同时对清除 Map 中缓存的请求唯一标识。同时对响应过来的状态码和数据格式做了统一处理。

### 2-4 课后练习

当请求发生错误时，尝试重新请求，最大请求次数 3 次，之后放弃请求。参考：[axios 设置接口 retry 次数与间隔时间 - echolife - 博客园](https://www.cnblogs.com/echolife/p/11390141.html)。

## 3. 开发一体化审核平台首页

### 3-1 开发首页前准备

你需要在开发之前将 vue 初始化工程创建的文件修改，以及修改 vue-router 配置。我们修改 src 目录下 app.vue 文件代码，app.vue 是首页文件，可以直接通过 http://localhost:8080 访问到

```
<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: "app",
  components: {},
};
</script>

<style lang="scss">
* {
  margin: 0px;
  padding: 0px;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}
body {
  background-color: #efeaed;
}
</style>
```

备注：其中 css 样式设置所有元素的 padding 和 margin 为 0，是为了统一不同浏览器的两个值的默认值。vue-router 的配置文件代码：

```
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

let routes = [
{
  path: '/home',
  icon: 'Management',
  name: '审批中心主页',
  component: null,
  children: []
},
{
  path: '/todo',
  icon: 'List',
  name: '流程待处理',
  component: null,
  children: []
}];

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
```

备注：上面写了两个没有组件或者没有页面的路径以便于后续使用，组件后续添加。之后删除位于 src 目录下工程初始化创建时创建的 AboutView 文件。

### 3-2 开发首页-页面分析

终于到了开发页面的环节，先看下开发后的效果或者设计稿：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/h3wKHTKcZBsllzaRLFPyDpE9Uop6EdU4aC7Fj5Wx.png)

这里我将页面划分为上下两部分，其中下又分为左右两部分。

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/zHF5AOnBVDiD0ee8GJHrpNODOw2FCzsQS1HnoT6I.png)

其中上部分也就是顶部导航固定。下部分的左侧导航栏固定，下部分右侧部分也就是内容区使用 margin-left 实现其位置。

### 3-3 开发首页-开发顶部导航

按照 3-2 的任务分析，开始开发。使用固定定位结合 flex 布局开发项目顶部导航，代码如下：

```
<template>
    <div class="container">
        <header>
          <div class="logo">
            <i class="el-icon-discover" style="display:block;width: 20px; height: 20px; margin-right: 8px"></i>
            <span>兔子审核</span>
          </div>
          <div class="slogo">
            <p class="line"></p>
            <p class="slogo-content">一体化审核平台！</p>
          </div>
          <div class="userinfo">
            <el-dropdown trigger="hover" @command="logout">
                <i class="el-icon-user" style="color:#fff;font-size:16px;"></i>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item>我的消息</el-dropdown-item>
                  <el-dropdown-item>设置</el-dropdown-item>
                  <el-dropdown-item command="logout" divided
                    >退出登录</el-dropdown-item
                  >
                </el-dropdown-menu>
            </el-dropdown>
          </div>
        </header>
    </div>
</template>

<script>
export default {
    data() {
        return {
        }
    },
    methods: {
    }
}

</script>

<style scoped lang="scss">
.container {
    header {
        position: fixed;
        top: 0;
        height: 48px;
        line-height: 48px;
        width: 100%;
        background: #1e80ff;
        color: #fff;
        z-index: 1000;
        display: flex;

        .logo {
            height: 100%;
            width: 100%;
            display: flex;
            align-items: center;
            width: 200px;
            padding-left: 8px;
            font-weight: bold;

            span {
                font-size: 16px;
            }
        }

        .slogo {
            flex: 1;
            display: flex;
            align-items: center;

            p.line {
                height: 20px;
                background-color: #ccc;
                width: 1px;
            }

            p.slogo-content {
                margin-left: 8px;
                color: #fff;
            }
        }

        .userinfo {
            display: flex;
            align-items: center;
            padding-right: 16px;
            flex: 1;
            justify-content: flex-end;

            .avatar {
                width: 24px;
                height: 24px;
                cursor: pointer;
                color: #fff;
            }
        }

    }
}
</style>
```

备注：上述代码采用固定定位结合 flex 布局实现。预览效果

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/qCDmUvAv6vpGj3Sq8KAdcx7IXNR9DTAKAGvl9ZJq.png)

### 3-4 开发首页-开发左侧导航

按照从上到下，从左到右的总体开发原则。先进行左侧导航开发，左侧导航使用固定定位，并使用 elment-ui 的导航组件添加导航。具体使用的是 menu 菜单，详情见：[组件 | Element](https://element.eleme.cn/#/zh-CN/component/menu)。

#### 3-4-1 开发无内容的左侧导航

我们修改 app.vue 文件，增加代码

```
<template>
    <div class="container">
        ...
        <aside class="nav">

        </aside>
    </div>
</template>

<script>
export default {
    data() {
        return {
        }
    },
    methods: {
    }
}

</script>

<style scoped lang="scss">
    // 增加nav类
    .nav {
        position: fixed;
        top: 48px;
        background-color: #fff;
        bottom: 0;
        width: 208px;
    }
}
</style>
```

备注：上述代码采用了固定定位。预览效果

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/kRtjTTQibb46ylhKUxVcMEN4e6xbBQ2NOPNRZGuQ.png)

#### 3-4-2 使用 vue-router 配置生成左侧导航

左侧导航具体实现使用 element-ui 的 el-menu 组件，其配置参数可以写死，也可以使用 vue-router 配置动态生成导航。因为我已经写好了 vue-router 文件，这里就直接实现动态生成导航，修改 app.vue 文件，添加如下代码：

```
<template>
    <div class="container">
        ……
        <aside class="nav">
            <!-- 添加代码 -->
            <el-menu :default-openeds="['/']" :default-active="$route.path" router class="el-menu-vertical-demo"
                :collapse="isCollapse">
                <template v-for="item in $router.options.routes" :key="item.name">
                    <el-sub-menu :index="item.path"
                        v-if="item.children && item.children.length > 0">
                        <template slot="title">
                            <i :class="[item.icon]"></i>
                            <span>{{ item.name }}</span>
                        </template>
                        <template v-for="child in item.children" :key="child.name">
                            <el-menu-item :index="child.path">
                                {{ child.name }}</el-menu-item>
                        </template>
                    </el-sub-menu>
                    <el-menu-item :index="item.path" v-else>
                         <i :class="[item.icon]"></i>
                        <template slot="title">{{ item.name }}</template>
                    </el-menu-item>
                </template>
            </el-menu>
        </aside>
    </div>
</template>
```

备注：这里主要借助了 vue 内置的 api（$router.options.routes）结合 el-menu 实现导航的遍历输出

### 3-5 开发首页-设置右侧内容区域位置以及设置路由占位符

在页面分析中我们提到顶部导航和左侧导航内容都是相对不变的。在实际中只有右侧内容区发生变化。变化的部分对应的是访问路径的改变，所以我们可以在这里增加路由占位符。修改 App.vue 文件内容，增加 router-view 组件：

```
<template>
  <div class="container">
    <header>
      <div class="logo">
        <i class="el-icon-discover" style="display:block;width: 20px; height: 20px; margin-right: 8px"></i>
        <span>兔子审核</span>
      </div>
      <div class="slogo">
        <p class="line"></p>
        <p class="slogo-content">一体化审核平台！</p>
      </div>
      <div class="userinfo">
        <el-dropdown trigger="hover">
          <i class="el-icon-user" style="color:#fff;font-size:16px;"></i>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item>我的消息</el-dropdown-item>
            <el-dropdown-item>设置</el-dropdown-item>
            <el-dropdown-item divided>退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </header>
    <aside class="nav">
      <el-menu :default-openeds="['/']" :default-active="$route.path" router class="el-menu-vertical-demo">
        <template v-for="item in $router.options.routes" :key="item.name">
          <el-sub-menu :index="item.path" v-if="item.children && item.children.length > 0">
            <template slot="title">
              <i :class="[item.icon]"></i>
              <span>{{ item.name }}</span>
            </template>
            <template v-for="child in item.children" :key="child.name">
              <el-menu-item :index="child.path">
                {{ child.name }}</el-menu-item>
            </template>
          </el-sub-menu>
          <el-menu-item :index="item.path" v-else>
            <i :class="[item.icon]"></i>
            <template slot="title">{{ item.name }}</template>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>
    <aside class="content">
      <router-view></router-view>
    </aside>
    </aside>
  </div>
</template>

<script>
export default {
  data() {
    return {
    };
  },
  methods: {},
};
</script>

<style scoped lang="scss">
.container {
  header {
    position: fixed;
    top: 0;
    height: 48px;
    line-height: 48px;
    width: 100%;
    background: #1e80ff;
    color: #fff;
    z-index: 1000;
    display: flex;

    .logo {
      height: 100%;
      width: 100%;
      display: flex;
      align-items: center;
      width: 200px;
      padding-left: 8px;
      font-weight: bold;

      span {
        font-size: 16px;
      }
    }

    .slogo {
      flex: 1;
      display: flex;
      align-items: center;

      p.line {
        height: 20px;
        background-color: #ccc;
        width: 1px;
      }

      p.slogo-content {
        margin-left: 8px;
        color: #fff;
      }
    }

    .userinfo {
      display: flex;
      align-items: center;
      padding-right: 16px;
      flex: 1;
      justify-content: flex-end;

      .avatar {
        width: 24px;
        height: 24px;
        cursor: pointer;
        color: #fff;
      }
    }
  }

  .nav {
    position: fixed;
    top: 48px;
    background-color: #fff;
    bottom: 0;
    width: 208px;
  }

  .content {
    margin-left: 213px;
    margin-top: 53px;
  }
}
</style>
```

最终预览效果

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/S1hKTZfRckLlZI6eiWeXP2kuF36Iztsla4nckqwh.png)

### 3-6 开发审批中心主页

到这里开始真正开发路由对应的页面了。代码写在初始化工程时创建的 HomeView.vue 文件中，如下：

```vue
<template>
  <div class="home">
    <div class="breadcrumb">审批中心主页</div>
    <el-row :gutter="10">
      <el-col :span="5"
        ><div class="grid-content same">流程合计： 5</div></el-col
      >
      <el-col :span="5"><div class="grid-content same">已处理：2</div></el-col>
      <el-col :span="5"><div class="grid-content same">待处理：3</div></el-col>
      <el-col :span="9"
        ><div class="grid-content four">
          <p>
            <i class="el-icon-message-solid" style="color:#67c23a"></i>
            <span>消息提醒</span>
          </p>
          <div class="mes-box">
            <p>
              <span>
                <i class="el-icon-info info-icon"></i>
                <span class="mes">消息1</span> </span
              ><span class="mes">xx1</span>
            </p>
            <p>
              <span>
                <i class="el-icon-info info-icon"></i>
                <span class="mes">消息2</span> </span
              ><span class="mes">xx2</span>
            </p>
          </div>
        </div></el-col
      >
    </el-row>
    <el-row :gutter="10" class="echart-box">
      <el-col :span="12">
        <el-card class="box-card">
          <template slot="header">
            <div class="card-header">
              <span>近一年任务累计统计图</span>
            </div>
          </template>
          <div class="stack-line echart"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="box-card">
          <template slot="header">
            <div class="card-header">
              <span>业务详细占比图</span>
            </div>
          </template>
          <div class="doughnut echart"></div> </el-card
      ></el-col>
    </el-row>
  </div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "HomeView",
  methods: {
    darwEchart(dom, option) {
      const chartDom = document.querySelector(dom);
      const myChart = echarts.init(chartDom);
      option && myChart.setOption(option);
      return myChart;
    },
    darwEchartStackLine() {
      const option = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["流程合计", "已处理", "待处理"],
        },
        grid: {
          left: "3%",
          right: "7%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          name: "月份",
          type: "category",
          // boundaryGap: false,
          data: [
            "2021-10",
            "2021-11",
            "2021-12",
            "2022-1",
            "2022-2",
            "2022-3",
            "2022-4",
            "2022-5",
            "2022-6",
            "2022-7",
          ],
        },
        yAxis: {
          name: "任务量",
          type: "value",
        },
        series: [
          {
            name: "流程合计",
            type: "line",
            stack: "Total",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: "已处理",
            type: "line",
            stack: "Total",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            name: "待处理",
            type: "line",
            stack: "Total",
            data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
        ],
      };
      this.darwEchart("div.stack-line", option);
    },
    darwEchartDoughnut() {
      const option = {
        tooltip: {
          trigger: "item",
        },
        legend: {
          orient: "vertical",
          left: "left",
        },
        series: [
          {
            name: "Access From",
            type: "pie",
            radius: "50%",
            data: [{ value: 1048, name: "授信审核" }],
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)",
              },
            },
          },
        ],
      };
      this.darwEchart("div.doughnut", option);
    },
  },
  mounted() {
    this.darwEchartStackLine();
    this.darwEchartDoughnut();
  },
};
</script>
<style lang="scss" scoped>
.home {
  overflow: hidden;
}
.same {
  background-color: #fff;
  display: flex;
  padding-left: 10px;
  height: 100px;
  align-items: center;
  font-size: 12px;
}
.four {
  background-color: #fff;
  height: 100px;
  padding: 10px;
  box-sizing: border-box;
  position: relative;
  > p {
    display: flex;
    align-items: center;
    justify-content: center;
    span {
      margin-left: 5px;
    }
  }
  .mes-box {
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 10px;

    p {
      display: flex;
      justify-content: space-between;
      .info-icon {
        color: #e6a23c;
        font-size: 12px;
      }
      .mes {
        font-size: 12px;
      }

      span:first-child {
        display: flex;
        align-items: center;
        .mes {
          margin-left: 5px;
        }
      }
    }
  }
}
.echart-box {
  margin-top: 5px;
  .echart {
    height: 300px;
  }
  ::v-deep .el-card__header {
    padding: 0;
    .card-header {
      padding: 5px 10px;
      background-color: #c6e2ff;
      span {
        font-size: 14px;
        border-left: 4px solid #409eff;
        padding-left: 5px;
      }
    }
  }
}

.breadcrumb {
  margin-bottom: 5px;
  background-color: #fff;
  padding: 10px;
}
</style>
```

备注：上述代码使用了 element-ui 的 el-card 和 el-row 组件。使用 echarts 绘制图例。

配置对应的 vue-router，同时将根路由重定向到/home，同时为了不显示根路由配置，需要隐藏根路由的路由配置，这里给路由配置添加新参数 hidden，hidden:true 表示隐藏。

```js
import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

let routes = [
  {
    path: "/",
    redirect: "/home",
    children: [],
    hidden: true,
  },
  {
    path: "/home",
    icon: "Management",
    name: "审批中心主页",
    component: HomeView,
    children: [],
  },
  {
    path: "/todo",
    icon: "List",
    name: "流程待处理",
    component: null,
    children: [],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
export default router;
```

注意：因为路由配置增加了新参数 hidden，所以前面 3-4-2 任务中动态生成的左边导航需要重写，如下：

```html
<template>
  <div class="container">
    ……
    <aside class="nav">
      <!-- 添加代码 -->
      <el-menu
        :default-openeds="['/']"
        :default-active="$route.path"
        router
        class="el-menu-vertical-demo"
        :collapse="isCollapse"
      >
        <template v-for="item in $router.options.routes">
          <el-sub-menu
            :index="item.path"
            :key="item.name"
            v-if="!item.hidden && item.children && item.children.length > 0"
          >
            <template slot="title">
              <i :class="[item.icon]"></i>
              <span>{{ item.name }}</span>
            </template>
            <template v-for="child in item.children">
              <el-menu-item
                :index="child.path"
                :key="child.name"
                v-if="!child.isPermisson"
              >
                {{ child.name }}</el-menu-item
              >
            </template>
          </el-sub-menu>
          <el-menu-item
            :index="item.path"
            :key="item.name"
            v-else-if="!item.hidden && !item.isPermisson"
          >
            <i :class="[item.icon]"></i>
            <template slot="title">{{ item.name }}</template>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>
  </div>
</template>
```

预览

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/EwLsoEW3v2bEiVTqaRPG1yVElvsJ4JYSCblHt5uj.png)

### 3-7 课后练习

练习使用动态路由：[带参数的动态路由匹配 | Vue Router](https://router.vuejs.org/zh/guide/essentials/dynamic-matching.html)。

## 4. 开发一体化审核平台流程待处理

### **4-1 增加流程待处理菜单路由配置**

效果图中的流程待处理菜单一共有 5 个页面。在 src 目录下 views 文件夹下创建 ToDo.vue、HandleTask.vue、FlowView.vue、SeeLog.vue、LogDetail.vue 文件，分别作为流程待处理、处理任务、流程视图、查看日志和日志详情页面文件，同时修改 vue-router 配置，添加相应配置。同时隐藏处理任务、流程视图、查看日志和日志详情页面。

```js
import Vue from "vue";
import VueRouter from "vue-router";

import HomeView from "../views/HomeView.vue";
import ToDo from "../views/ToDo.vue";
import Error from "../views/Error.vue";
import LogDetail from "../views/LogDetail.vue";
import FlowView from "../views/FlowView.vue";
import HandleTask from "../views/HandleTask.vue";
import SeeLog from "../views/SeeLog.vue";

Vue.use(VueRouter);

let routes = [
  {
    path: "/",
    redirect: "/home",
    children: [],
    hidden: true,
  },
  {
    path: "/home",
    icon: "Management",
    name: "审批中心主页",
    component: HomeView,
    children: [],
  },
  {
    path: "/todo",
    icon: "List",
    name: "流程待处理",
    component: ToDo,
    children: [],
  },
  {
    path: "/handletask",
    icon: "List",
    name: "处理任务",
    component: HandleTask,
    hidden: true,
    children: [],
  },
  {
    path: "/flowview",
    icon: "List",
    name: "流程视图",
    component: FlowView,
    children: [],
    hidden: true,
  },
  {
    path: "/seelog",
    icon: "List",
    name: "查看日志",
    component: SeeLog,
    children: [],
    hidden: true,
  },
  {
    path: "/logdetail",
    icon: "List",
    name: "日志详情",
    component: LogDetail,
    children: [],
    hidden: true,
  },
];

const router = new VueRouter({
  mode: "history",
  routes,
});
export default router;
```

### **4-2 使用 Element-ui 组件开发页面**

#### 4-2-1 开发流程待处理页面

主要使用 element-ui 的 el-button、el-table 和 el-Pagination 组件，开发后代码：

```vue
<template>
  <div class="container">
    <div class="search-box">
      <el-form :inline="true" :model="filters" class="demo-form-inline">
        <el-form-item label="客户号">
          <el-input
            clearable
            v-model="filters.customerCode"
            placeholder="客户号"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            @click="onSubmit"
            :loading="loading.btnLoading"
            >搜索</el-button
          >
        </el-form-item>
      </el-form>
    </div>
    <el-table
      :data="tableData"
      stripe
      style="width: 100%"
      v-loading="loading.listLoading"
    >
      <el-table-column type="index" width="50" label="序号" />

      <el-table-column prop="projectCode" label="项目编号" width="120" />
      <el-table-column prop="customerCode" label="客户号" width="120" />
      <el-table-column prop="customer" label="客户名称" width="120" />
      <el-table-column
        prop="flowtemplateType"
        label="流程模板类型"
        width="120"
      />
      <el-table-column prop="projectName" label="项目名称" width="120" />
      <el-table-column prop="flowType" label="流程类型" min-width="120" />

      <el-table-column fixed="right" label="操作" width="360">
        <template slot-scope="{ row }">
          <el-button link type="primary" @click="gotoHandleTask" size="small">
            处理任务
          </el-button>
          <el-button link type="primary" @click="gotoFlowView" size="small">
            流程视图
          </el-button>
          <el-button link type="primary" @click="gotoSeeLog" size="small">
            查看日志
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      layout="total, sizes, prev, pager, next, jumper"
      :currentPage="page"
      :page-size="pageSize"
      @current-change="handleCurrentChange"
      @size-change="sizeChange"
      :page-sizes="[10, 20, 40, 50]"
      :total="total"
      class="pagination"
    >
    </el-pagination>
  </div>
</template>
<script>
import api from "./api/";

export default {
  data() {
    return {
      total: 0,
      page: 1,
      pageSize: 10,
      loading: {
        listLoading: false,
        btnLoading: false,
      },
      tableData: [
        {
          projectCode: "2016-05-03",
          customerCode: "Tom",
          customer: "No. 189, Grove St, Los Angeles",
          flowtemplateType: "",
          projectName: "",
          flowType: "",
        },
      ],
      filters: {
        customerCode: "",
      },
    };
  },
  methods: {
    handleCurrentChange() {
      this.getTodoListData();
    },
    sizeChange() {
      this.getTodoListData();
    },
    onSubmit() {
      this.loading.btnLoading = true;
      this.page = 1;
      this.pageSize = 10;
      this.getTodoListData();
    },
    gotoHandleTask() {
      this.$router.push("/handletask");
    },
    gotoFlowView() {
      this.$router.push("/seelog");
    },
    gotoSeeLog() {
      this.$router.push("/seelog");
    },
    getTodoListData() {
      let para = {
        page: this.page,
        code: this.filters.customerCode,
        pageSize: this.pageSize,
      };
      this.loading.listLoading = true;

      api
        .getTodoListPage(para)
        .then((res) => {
          this.tableData = res.projects;
          this.total = res.total;
        })
        .finally(() => {
          this.loading.btnLoading = false;
          this.loading.listLoading = false;
        });
    },
  },
  mounted() {
    this.getTodoListData();
  },
};
</script>
<style lang="scss" scoped>
.container {
  background: #fff;
  overflow: hidden;
  padding: 10px;
  .pagination {
    clear: both;
    margin-top: 10px;
    padding-bottom: 10px;
    float: right;
  }
}
</style>
```

对应 api 文件接口：

```js
import {
  ajaxGetData,
  ajaxPostData,
  ajaxPostJson,
  ajaxPutJson,
  ajaxDeleteJson,
} from "@/config/ajax";
const api = {
  getTodoListPage(params) {
    return ajaxGetData({ url: `/todo/listpage`, params: params });
  },
};
export default api;
```

对应 mock 查询接口为：

```js
import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { Projects } from "./project";
let _Project = Projects;
export default {
  /**
   * mock bootstrap
   */
  bootstrap() {
    let mock = new MockAdapter(axios);

    //获取项目列表（分页）
    mock.onGet("/todo/listpage").reply((config) => {
      let { page, code, pageSize } = config.params;
      let mockProjects = _Project.filter((project) => {
        if (code && project.projectName.indexOf(code) == -1) return false;
        return true;
      });
      let total = mockProjects.length;
      mockProjects = mockProjects.filter(
        (u, index) => index < pageSize * page && index >= pageSize * (page - 1)
      );
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve([
            200,
            {
              code: 200,
              total: total,
              projects: mockProjects,
            },
          ]);
        }, 500);
      });
    });
  },
};
```

备注：./project 文件数据可以查看项目后的参考代码

预览效果如下:

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/0vpF0r9nS18NFCfhUQDrr1zvt2rSnxpFzjCRJmDX.png)

#### 4-2-2 开发处理任务页面

主要使用 element-ui 的 el-tabs、el-button 组件，开发后代码：

```
<template>
  <div class="container">
    <div class="tab-box">
      <el-tabs v-model="activeName" class="tabs">
        <el-tab-pane label="客户信息" name="first">
          <el-button type="primary">单一客户基本信息</el-button>
          <div class="table-box">
            <h4>单一客户信息</h4>
            <table>
              <tr>
                <td>客户信息</td>
                <td></td>
                <td>子系统绑定ID</td>
                <td></td>
              </tr>
              <tr>
                <td>客户类型</td>
                <td></td>
                <td>客户子系统</td>
                <td></td>
              </tr>
              <tr>
                <td>证件类型</td>
                <td></td>
                <td>证件号码</td>
                <td></td>
              </tr>
              <tr>
                <td>行业分类</td>
                <td></td>
                <td>客户状态</td>
                <td></td>
              </tr>
            </table>
          </div>
        </el-tab-pane>
      </el-tabs>
      <div class="back-box">
        <i class="el-icon-arrow-left"></i>
        <el-button @click="backPage" type="text">返回</el-button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      activeName: "first",
    };
  },
  methods: {
    backPage() {
      this.$router.back();
    },
  },
};
</script>
<style lang="scss" scoped>
.container {
  padding: 10px;
  padding-top: 0;
  background-color: #fff;
  .table-box {
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      td {
        border: 1px solid #d4d7de;
        width: 25%;
        height: 24px;
        vertical-align: middle;
        text-align: right;
        padding-right: 5px;
        font-size: 12px;
      }
      td:nth-child(2n + 1) {
        background: #e4e7ed;
      }
    }
    h4 {
      font-size: 13px;
      border-left: 4px solid #409eff;
      padding-left: 5px;
      margin-top: 10px;
    }
  }
  .tab-box {
    display: flex;
    .back-box {
      width: 100px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      .el-button {
        padding-left: 0;
      }
    }
    .tabs {
      flex: 1;
    }
  }
}
</style>
```

备注：主要使用了 table 布局

预览效果如下:

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/oLuSy7uY1XXoZPh0GlB5SJQPTUoaswzSkPb3kav4.png)

#### 4-2-3 开发流程视图页面

主要使用 element-ui 的 el-tabs 和 table 原生组件，开发后代码：

```
<template>
  <div class="container">
    <div class="tab-box">
      <div class="name">工作流程</div>
      <div class="back-box">
        <i class="el-icon-arrow-left"></i>
        <el-button @click="backPage" type="text">返回</el-button>
      </div>
    </div>
    <table>
      <tr>
        <th>阶段</th>
        <th>职能</th>
        <th>操作人</th>
        <th>职位</th>
        <th>机构</th>
        <th>完成时间</th>
        <th>停留时间（天）</th>
        <th>联系方式</th>
        <th>操作</th>
      </tr>
      <tr>
        <td rowspan="3">发起</td>
        <td>客户经理</td>
        <td></td>
        <td></td>
        <td width="10%">
          中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行
        </td>
        <td></td>
        <td></td>
        <td></td>
        <td width="8%"><el-button type="text">发送短信</el-button></td>
      </tr>
      <tr>
        <td>公司秘书</td>
        <td></td>
        <td></td>
        <td>
          中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行
        </td>
        <td></td>
        <td></td>
        <td></td>
        <td><el-button type="text">发送短信</el-button></td>
      </tr>
      <tr>
        <td>业务审核人</td>
        <td></td>
        <td></td>
        <td>
          中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行
        </td>
        <td></td>
        <td></td>
        <td></td>
        <td><el-button type="text">发送短信</el-button></td>
      </tr>
      <tr>
        <td>秘书</td>
        <td></td>
        <td></td>
        <td></td>
        <td>
          中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行中国人民银行
        </td>
        <td></td>
        <td></td>
        <td></td>
        <td width="8%">
          <el-button type="text">发送短信</el-button>
        </td>
      </tr>
      <tr>
        <td>尽责</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>投票</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>审批</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>批复</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
      <tr>
        <td>结束</td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    </table>
    <div class="btn-box">
      <el-button type="primary">查看人员历史</el-button>
      <el-button type="primary">查询系统建设授权结果</el-button>
    </div>
  </div>
</template>
  <script>
export default {
  data() {
    return {
      activeName: "first",
    };
  },
  methods: {
    backPage() {
      this.$router.back();
    },
  },
};
</script>
  <style lang="scss" scoped>
.container {
  padding: 10px;
  padding-top: 0;
  background-color: #fff;
  .btn-box {
    text-align: center;
    margin-top: 10px;
  }
  table {
    width: 100%;
    border: 1px solid #909399;
    td {
      border: 1px solid #909399;
      border-collapse: collapse;
      text-align: center;
      font-size: 12px;
    }
    th {
      background-color: #e6e8eb;
      font-size: 12px;
      height: 30px;
    }
  }
  .tab-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .name {
      font-size: 13px;
      border-left: 4px solid #409eff;
      padding-left: 5px;
    }
    .back-box {
      width: 100px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      .el-button {
        padding-left: 0;
      }
    }
    .tabs {
      flex: 1;
    }
  }
}
</style>
```

备注：主要使用 table 布局

预览效果如下:

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/Xul25YpLhqYSbsYMS51rmXGoW5UUw8aueIEDUE0M.png)

#### 4-2-4 开发日志信息页面

主要使用 element-ui 的 el-table 和 el-button 组件，开发后代码：

```
<template>
  <div class="container">
    <div class="tab-box">
      <div>日志信息总条数：{{ total }}</div>
      <div class="back-box">
        <i class="el-icon-arrow-left"></i>
        <el-button @click="backPage" type="text">返回</el-button>
      </div>
    </div>
    <el-table :data="tableData" stripe style="width: 100%" v-loading="loading.listLoading">
      <el-table-column type="index" width="50" label="序号" />

      <el-table-column prop="projectCode" label="项目编号" width="120" />
      <el-table-column prop="handler" label="处理人" width="120" />
      <el-table-column prop="handlerBank" label="处理人所在银行" width="120" />
      <el-table-column prop="handlerOrgan" label="处理人所在机构" width="120" />
      <el-table-column prop="handlerDepart" label="处理人所在部门" min-width="120" />

      <el-table-column prop="handletime" label="开始处理时间" width="120" />
      <el-table-column prop="handleFinishtime" label="处理完成时间" min-width="120" />
      <el-table-column prop="sector" label="环节" min-width="120" />
      <el-table-column prop="handleRes" label="处理结论" min-width="120" />
      <el-table-column prop="sectorRes" label="环节处理标识" min-width="120" />

      <el-table-column fixed="right" label="操作" width="240">
        <template slot-scope="{ row }">
          <el-button link type="primary" @click="gotoLogDetail(row)" size="small">
            查看详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination layout="total, sizes, prev, pager, next, jumper" :currentPage="page" :page-size="pageSize"
      @current-change="handleCurrentChange" @size-change="sizeChange" :page-sizes="[10, 20, 40, 50]" :total="total"
      class="pagination">
    </el-pagination>
  </div>
</template>
<script>
import api from "./api/";

export default {
  data() {
    return {
      total: 0,
      pageSize: 10,
      page: 1,
      loading: {
        listLoading: false,
      },
      tableData: [
        {
          projectCode: "2016-05-03",
          handler: "Tom",
          handlerBank: "No. 189, Grove St, Los Angeles",
          handlerOrgan: "",
          handlerDepart: "",
          handletime: "",
          handleFinishtime: "",
          sector: "",
          handleRes: "",
          sectorRes: "",
        },
      ],
    };
  },
  methods: {
    sizeChange() {
      this.getLogListPage();
    },
    handleCurrentChange() {
      this.getLogListPage();
    },
    gotoLogDetail(row) {
      this.$router.push({
        path: "/logdetail",
        query: {
          id: row.projectCode,
        },
      });
    },
    backPage() {
      this.$router.back();
    },
    getLogListPage() {
      let para = {
        page: this.page,
        pageSize: this.pageSize,
      };
      this.loading.listLoading = true;

      api
        .getLogListPage(para)
        .then((res) => {
          this.tableData = res.logs;
          this.total = res.total;
        })
        .finally(() => {
          this.loading.listLoading = false;
        });
    },
  },
  mounted() {
    this.getLogListPage();
  },
};
</script>
<style lang="scss" scoped>
.container {
  background: #fff;
  overflow: hidden;
  padding: 10px;

  .tab-box {
    display: flex;
    justify-content: space-between;

    .back-box {
      width: 100px;
      display: flex;
      justify-content: center;
      align-items: center;

      .el-button {
        padding-left: 0;
      }
    }

    .tabs {
      flex: 1;
    }
  }

  .pagination {
    clear: both;
    margin-top: 10px;
    padding-bottom: 10px;
    float: right;
  }
}
</style>
```

对应 api 接口：

```
import { ajaxGetData, ajaxPostData, ajaxPostJson, ajaxPutJson, ajaxDeleteJson } from '@/config/ajax'
const api = {
  getLogListPage (params) {
    return ajaxGetData({ url: `/log/listpage`, params: params })
  }
}
export default api
```

对应 mock 查询接口为：

```
//获取用户列表（分页）
    mock.onGet('/log/listpage').reply(config => {
      let {page, pageSize} = config.params;
      let mockLogs = _Logs.filter(user => {
        return true;
      });
      let total = mockLogs.length;
      mockLogs = mockLogs.filter((u, index) => index < pageSize * page && index >= pageSize * (page - 1));
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve([200, {
            code: 200,
            total: total,
            logs: mockLogs
          }]);
        }, 500);
      });
    });
```

预览效果如下:

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/Wel48Geo7PtsIMDF3Dc0Y1oEF01FnfkprdTZH4vr.png)

#### 4-2-5 开发日志详情页面

主要使用 element-ui 的 el-row 和 el-form 组件，开发后代码：

```vue
<template>
  <div class="container">
    <div class="tab-box">
      <div>日志信息详情</div>
      <div class="back-box">
        <i class="el-icon-arrow-left"></i>
        <el-button @click="backPage" type="text">返回</el-button>
      </div>
    </div>
    <el-form
      label-position="left"
      v-loading="loading"
      disabled
      label-width="100px"
      :model="ruleForm"
    >
      <el-row :gutter="24">
        <el-col :span="6"></el-col>
        <el-col :span="6">
          <el-form-item label="项目编号">
            <el-input v-model="ruleForm.projectCode" />
          </el-form-item>
          <el-form-item label="处理人">
            <el-input v-model="ruleForm.handler" />
          </el-form-item>
          <el-form-item label="处理人所在机构">
            <el-input v-model="ruleForm.handlerOrgan" />
          </el-form-item>
          <el-form-item label="开始处理时间">
            <el-input v-model="ruleForm.handletime" />
          </el-form-item>
          <el-form-item label="环节完成标识">
            <el-input v-model="ruleForm.sectorRes" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="环节">
            <el-input v-model="ruleForm.sector" />
          </el-form-item>
          <el-form-item label="处理人所在银行">
            <el-input v-model="ruleForm.handlerBank" />
          </el-form-item>
          <el-form-item label="处理人所在部门">
            <el-input v-model="ruleForm.handlerDepart" />
          </el-form-item>
          <el-form-item label="处理完成时间">
            <el-input v-model="ruleForm.handleFinishtime" />
          </el-form-item>
        </el-col>
        <el-col :span="6"></el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import api from "./api/";

export default {
  components: {},
  data() {
    return {
      loading: false,
      ruleForm: {
        projectCode: "",
        handler: "",
        handlerBank: "",
        handlerOrgan: "",
        handlerDepart: "",
        handletime: "",
        handleFinishtime: "",
        sector: "",
        handleRes: "",
        sectorRes: "",
      },
    };
  },
  methods: {
    backPage() {
      this.$router.back();
    },
    getLogDetail() {
      let para = {
        projectCode: this.route.query.id || "",
      };
      this.loading = true;
      api
        .getLogDetail(para)
        .then((res) => {
          this.ruleForm = res.log;
        })
        .finally(() => {
          this.loading = false;
        });
    },
  },
  mounted() {
    this.getLogDetail();
  },
};
</script>
<style lang="scss" scoped>
.container {
  padding: 10px;
  padding-top: 0;
  background-color: #fff;
  overflow: hidden;

  .tab-box {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .back-box {
      width: 100px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;

      .el-button {
        padding-left: 0;
      }
    }

    .tabs {
      flex: 1;
    }
  }
}
</style>
```

对应 api 接口：

```
import { ajaxGetData, ajaxPostData, ajaxPostJson, ajaxPutJson, ajaxDeleteJson } from '@/config/ajax'
const api = {
  getLogDetail (params) {
    return ajaxGetData({ url: `/log/detail`, params: params })
  }
}
export default api
```

对应 mock 查询接口为：

```
//获取日志详情
    mock.onGet('/log/detail').reply(config => {
      let {projectCode} = config.params;
      let mockLog = _Logs.find(user => {
        return user.projectCode === projectCode
      });

      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve([200, {
            log: mockLog,
            code: 200
          }]);
        }, 500);
      });
    });
```

预览效果如下：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/ZaP4gQaWqLHXvIA9C4iaebfR8KwiCUkWs9gady46.png)

## 5. 优化一体化审核平台

### 5-1 引入不同开发环境下环境配置

不同开发环境下后端服务地址是不一致的，为此我们可以使用 vue-cli 提供的不同环境下配置不同环境变量，标记常量在不同环境下配置不同的后端服务地址。详情：[模式和环境变量 | Vue CLI](https://cli.vuejs.org/zh/guide/mode-and-env.html)。

![效果图](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/RzjCrSrSwBF509CpC8Ux03FhNWyVNwzZHUWQWMLD.png)

同时修改 package.js 文件

```
"scripts": {
    "serve": "vue-cli-service serve --mode development",
    "build": "vue-cli-service build",
    "build:prod": "vue-cli-service build --mode production",
    "build:test": "vue-cli-service build --mode test",
    "lint": "vue-cli-service lint"
  },
```

备注：serve 是本地开发环境，build:prod 是生产环境，build:test 是测试环境。

### 5-2 利用 vue.config.js 优化项目

添加 Gzip 压缩，减小文件大小。这样同等网络条件下可以加快拉取服务端资源，进而加快渲染。修改 vue.config.js 文件。

```
const { defineConfig } = require('@vue/cli-service')
const CompressionWebpackPlugin = require('compression-webpack-plugin')
const productionGzipExtensions = ['js', 'css']

module.exports = defineConfig({
  lintOnSave: false,
  productionSourceMap: false,
  configureWebpack: {
    plugins: [
      new CompressionWebpackPlugin({
        filename: '[path][base].gz',//[file] 会被替换成原始资源。[path] 会被替换成原始资源的路径， [query] 会被替换成查询字符串
        algorithm: 'gzip',//压缩成gzip
        //所有匹配该正则的资源都会被处理。默认值是全部资源。
        test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
        threshold: 10240,//只有大小大于该值的资源会被处理。单位是 bytes。默认值是 0。
        minRatio: 0.8//只有压缩率小于这个值的资源才会被处理。默认值是 0.8。
      })
    ]
  }
})
```

### 5-3 其他优化手段

#### 5-3-1 根据不同的开发环境，配置不同的 source-map

生产环境下关闭 source-map，改配置默认是开启的。关于 source-map 知识点：[Source Map_shea_mong 的博客-CSDN 博客\_source-map](https://blog.csdn.net/sinat_22480443/article/details/115396135)。生产环境下关闭 source-map，可以减少生产环境代码大小，进而加快首次渲染速度。当然你也可以根据你的需要作出合适的选择：[devtool | webpack 中文网](https://www.webpackjs.com/configuration/devtool/)。

```
// 添加
module.exports = defineConfig({
  productionSourceMap: false,
})
```

#### 5-3-2 添加错误页面

当访问路径无匹配路由时候，统一跳转到一个错误页面。在 views 目录下添加 Error.vue 文件作为错误页面。同时 vue-router 添加相应路由配置，同时配置 hidden 为 true 不在左侧导航显示。

```
let routes = [
  ...
  {
  path: '*',
  component: Error,
  name: '错误页面',
  hidden: true
}];
```

### 5-4 使用谷歌浏览器衡量项目性能

那么我们怎么知道项目的渲染性能呢？比如首屏渲染速度，比如 SEO，比如性能等。我们可以采用谷歌浏览器的 Lighthouse。

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/Vhp1IXo1wJXfOw6MJu7pj3OF5dWb8yElksbyXpzw.png)

我们目前项目执行 npm run build，之后将编译结果放入服务器中，之后访问。使用 Lighthouse 测试一下结果：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/1116/admin/Lx7UvEV4BZ7GiSsebj6aVxcAB5TriJfUwcT5UFyi.png)

谷歌的 Lighthouse 提供了一种可以量化的网页性能指标，你可以借助此来判断所做的优化动作起了多大的优化作用。

# 响应式布局

## 1. 项目导学

### 你将获得什么

1. 巩固 vue-cli 创建项目
2. 学习 Element UI 的布局
3. 学习 Element UI form 组件
4. 学习 HTTP 请求类型，掌握 Axios 的基本用法
5. 学习浏览器 Cookie、LocalStorage 的相关知识
6. 学习 Vue Router 的基本用法
7. 学习 Element UI 的 menu、progress、table 基础组件
8. 学习 Vue 组件的生命周期和回调函数

## 2. 完成登录页面的前端开发

### 1 - 任务说明

**描述**：使用 Element UI 完成登录页面整个前端的开发。

**要求**：进一步学习 Element UI 布局、表单组件，学习 Element UI 组件库 ICON 知识。

登录页面的预览效果：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/JrNVrzVTJmeSFCa2WyaHnfrg4MidkmOHXBefQlAX.png)

> 切图素材下载：https://jiker.feishu.cn/file/boxcnkZHJbaEt47wO12QJ74nUYd

### 2 - 任务提示

#### 2.1 - 安装相关依赖包

在项目根目录打开命令行控制台，执行以下命令：

```
npm install element-ui axios vue-router@3.2.0 json-server  --save
```

上述命令使用 npm 安装了 Element-ui、Axios 3.2.0 版本的 vue-router 和 json-server，然后修改 src 目录下的 main.js 文件如下：

```
import Vue from 'vue'
import VueRouter from 'vue-router'
import axios from 'axios'
import ElementUI from 'element-ui'
import App from './App'
import 'element-ui/lib/theme-chalk/index.css'

Vue.use(VueRouter)
Vue.use(ElementUI)
Vue.config.productionTip = false
Vue.prototype.$http = axios

new Vue({
  render: h => h(App)
}).$mount('#app')
```

上述代码利用 Vue 的插件机制，安装 vue-router 和 element-ui，同时将 axios 赋值给 Vue 的原型属性`$http`上，这样我们就可以直接 `this.$http` 访问到 axios。

#### 2.2 - 创建 Login 页面添加 Login 页面的路由配置

在项目 src 文件夹下的 components 的文件夹下，创建 Login.vue 文件作为登录页面，完成类似伪代码，这样就添加了 Login 页面。

```
<template>
  <div>login</div>
</template>
<script>
export default {
  name: "Login",
};
</script>
<style lang="scss" scoped>
</style>
```

然后打开 main.js 文件，创建一个数组：**路径和组件映射的数组**，同时为了更好的体验，默认访问路径重定向到 login 页面，然后创建 vueRouter 对象实例。如下所示：

```
import Vue from 'vue'
import VueRouter from 'vue-router'
import axios from 'axios'
import ElementUI from 'element-ui'
import App from './App'
import 'element-ui/lib/theme-chalk/index.css'

import Login from './components/Login'

Vue.use(VueRouter)
Vue.use(ElementUI)
Vue.config.productionTip = false
Vue.prototype.$http = axios
const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: Login
  },
]


const router = new VueRouter({
  mode: 'hash',
  routes
})
new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
```

这样之后还需要修改 app.vue 文件，目的是使路由配置发挥作用。注意这里去掉了 app.vue 最初的 style。

```
<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
  components: {
  }
}
</script>

<style>
</style>
```

完成上述步骤之后，在命令行中退出之前运行的 npm run serve 命令，重新启动 npm run serve 命令，这样做的目的是保证项目能够加载新创建的文件。然后再次访问[http://localhost:8080](http://localhost:8080/login)，就能看到 login 页面了。

> 注：如果发现命令行控制台报错，如下图所示。这是因为 vue-cli 创建的工程默认开启了 eslint 语法检查，这是检查的结果提示。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/n7Fc0ccLuYQWIFBWMxcpat11fMyBdmFSr8Ki8fKa.png)

如果想关闭此提示，可以打开根目录的 vue.config.js；之后修改为如下：

```
const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave:false // 增加代码
})
```

此时页面预览如下：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/kcjEanPgKkS6MmOBDYKoQ9FQtFkPXym7JfPG9JUW.png)

#### 2.3 - 完成登录页面的前端开发

具体到我们的登录页面分成上中下三部分，分别是 Header、Main 和 Footer，类似这样：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/T6XBHp77BcLRhe1oFemGUvBWQ5vNVn7Up53Q57Up.png)

在这里我们使用 Element UI 的布局容器进行页面布局，我们会使用下列组件完成页面的基本结构：`<el-container>外层容器`。当子元素中包含 `<el-header>` 或 `<el-footer>` 时，全部子元素会垂直上下排列，否则会水平左右排列。

- `<el-header>`顶栏容器。
- `<el-main>`主要区域容器。
- `<el-footer>`底栏容器。

添加代码到 Login.vue 文件中的 template 区域：

```
<template>
  <el-container>
    <el-header></el-header>
    <el-main></el-main>
    <el-footer></el-footer>
  </el-container>
</template>
```

上述代码就能帮助我们完成上中下三段的页面结构，具体 Container 布局容器，请参考这里，[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/container)。

接下来我们看看 Element UI 的 Layout 布局知识，`<el-row>`组件表示一行，`<el-col>`组件表示一列，有点像表格。默认 Element UI 由 24 分栏构成，我们可以给行添加多列，并制定列的宽度。比如：

```
<el-row>
  <el-col  :span="8"></el-col>
  <el-col  :span="8"></el-col>
  <el-col  :span="8"></el-col>
</el-row>
```

上面的代码是三列，每列 8 分栏。我们还可以制定每一列的偏移量或者对齐方式，具体教程请看这里[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/layout)。

对于上面的 Login 页面：

- **Header**：我们可以分成两列，比例为 4:20，左边使用了 Element UI 自带的葡萄图标 el-icon-grape（[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/icon)），右边是概览和文档。

- Main

  ：我们分成两行。第一行又分成两列，比例是 12:12，左边使用 el-image 组件展示图片，链接：

  https://pan.baidu.com/s/13n0e8V606ZXEqR0onTFLvQ

  提取码：u6uf。右边一列又分出 4 行，分别是文字“开始与众不同”“账号”“密码”“记住我”“忘记密码”，最后是登录按钮。

  - 第二行又分成三列，每一列中又分成三行，分别是 icon、标语和具体文字，icon 分别是 el-icon-magic-stick、el-icon-s-marketing、el-icon-odometer。大家可以给相应的元素加上 margin-top 或者 margin-buttom 来调整垂直位置。

- **Footer**：两行，每行一列，可以制定宽度和居中排列。

完成之后大致就是下面的效果，大家可以对部分内容自行发挥，不强求完全按照实例实现。ElementUI 带有默认样式，但依然需要我们手动给 DOM 元素添加 class 并实现相应的 style，完成局部样式调整。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/RZ7l6EVuby4vjNba4AN09vlQbgQzairGLIWc944W.png)

参考代码：

```
<template>
  <el-container>
    <el-header>
      <el-row>
        <el-col :span="4">
          <p class="nav-left">
            <i class="el-icon-grape"></i><span>订单管理系统</span>
          </p>
        </el-col>
        <el-col :span="20">
          <p class="nav-right"><span>概览</span><span>文档</span></p>
        </el-col>
      </el-row>
    </el-header>
    <el-main>
      <el-row>
        <el-col :span="12">
          <img class="working" src="../assets/working.png" />
        </el-col>
        <el-col :span="12">
          <div>
            <h2 style="color: #409eff">开始与众不同</h2>
            <el-form label-width="" label-position="left">
              <el-form-item label="" class="password-item">
                <el-input
                  prefix-icon="el-icon-user-solid"
                  placeholder="账号"
                  size="mini"
                ></el-input>
              </el-form-item>
              <el-form-item label="" class="password-item">
                <el-input
                  prefix-icon="el-icon-lock"
                  placeholder="密码"
                  show-password
                  size="mini"
                ></el-input>
              </el-form-item>
              <p class="handle-password">
                <el-checkbox>
                  <span style="font-size: 12px; color: #409eff">记住我</span>
                </el-checkbox>
                <el-link href="/" target="_blank" type="primary">
                <span style="font-size: 12px;">忘记密码</span></el-link>
              </p>
              <p>
                <el-button size="mini" type="primary">登录</el-button>
              </p>
            </el-form>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 40px">
        <el-col :span="8">
          <div class="main-intro">
            <i class="el-icon-magic-stick el-icon"></i>
            <h2 class="magic-stick">美观而强大</h2>
            <p>
              你会发现管理订单从未如此简单，
              无需任何基础立即上手，风格简约不简单，
              多终端自适应，响应快如闪电。
            </p>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="main-intro">
            <i class="el-icon-s-marketing el-icon"></i>
            <h2 class="s-marketing">体验超出预期</h2>
            <p>
              一种全新的连接用户与服务的方式，能够在微信内便捷的获取、传播，同时具有出众的使用体验。
            </p>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="main-intro">
            <i class="el-icon-odometer el-icon"></i>
            <h2 class="odometer">轻松完成工作</h2>
            <p>
              绑定支付宝或微信，即可开始线上销售。无论您是单个商品还是上百个商品。都可以轻松实现线上交易。
            </p>
          </div>
        </el-col>
      </el-row>
    </el-main>
    <el-footer>
      <el-row>
        <el-col>
          <div class="footer-box">
            <p>Designed by 前端项目组</p>
            <p>CopyRight ©2020. All Rights Reserved.</p>
          </div>
        </el-col>
      </el-row>
    </el-footer>
  </el-container>
</template>
<script>
export default {
  name: "Login",
};
</script>
<style  scoped>
p {
  padding: 0;
  margin: 0;
}
.nav-left,
.nav-right {
  height: 36px;
  display: flex;
  align-items: center;
}
.nav-left i {
  font-size: 30px;
  color: #409eff;
}
.nav-left span {
  font-size: 16px;
  color: #409eff;
}
.nav-right {
  justify-content: flex-end;
}
.nav-right span + span {
  margin-left: 20px;
}
.working {
  width: 400px;
}
.password-item {
  margin-bottom: 0;
}
.handle-password {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.footer-box {
  text-align: center;
  background-color: #f9fafc;
  font-size: 12px;
}
.el-icon {
  font-size: 30px;
}
.main-intro .el-icon-magic-stick,
h2.magic-stick {
  color: #409eff;
}
.main-intro .el-icon-s-marketing,
h2.s-marketing {
  color: #e6a23c;
}
.main-intro .el-icon-odometer,
h2.odometer {
  color: #67c23a;
}
</style>
```

#### 2.4 - 添加 404 页面和路由配置

如果用户把 localhost:8080/login 输入成 localhost:8080/**lgoni** 怎么办？我们的路由里面没有配置这个 URL，页面就不知道跳转到哪里了。因此，我们需要再添加一个 404 页面，匹配非正常 URL。

在 src 文件夹下面创建 NotFound.vue，里面写上“404”或者错误页面之类的文字，然后在 main.js 中，在变量 routes 的最后面加上下面的配置，这样当路由从上到下都没有匹配成功的路由时，会自动加载 NotFound 页面。

```
{
  path: '*',
  name: 'NotFound',
  component: NotFound
}
```

NotFound.vue 代码：

```
<template>
    <div>这是404页面</div>
</template>
```

同学们可以自己针对性的做优化。

### 3 - 课后练习

进一步优化 404 页面，添加返回首页按钮。

参考代码：

```
<template>
    <div>
        <h4>这是404页面</h4>
        <el-button @click="$router.back()" type='primary'>返回上一页</el-button>
    </div>
</template>
```

## 3. 完成登陆页面的登陆表单

### 1 - 任务说明

**描述**：完成登录页面的登录表单部分的组件数据绑定和登录前的数据校验。

**要求**：学习 Element-UI 组件的数据绑定，以及学会利用`$message`组件提示验证结果。

### 2 - 任务提示

#### 2.1 - 给组件绑定数据

（1）Element UI input 组件

Element UI input 组件就是输入框，`<el-input>`给我们提供了非常多的功能和形式来完成各种需求，比如文本框、密码框、带图标的文本框等。

在登录页面中，我们使用了下列 input 组件：

```
<el-form-item label="" class="password-item">
    <el-input
        prefix-icon="el-icon-user-solid"
        placeholder="账号"
        size="mini">
    </el-input>
</el-form-item>
<el-form-item label="" class="password-item">
    <el-input
    prefix-icon="el-icon-lock"
    placeholder="密码"
    show-password
    size="mini">
    </el-input>
</el-form-item>
```

（2）Element UI 的 Checkbox 组件

Checkbox 组件可以完成单选和多选，在这里我们用单选就可以了：

```
<el-checkbox>
    <span style="font-size: 12px; color: #409eff">记住我</span>
</el-checkbox>
```

（3）Element UI 的 Link 组件

Link 组件表示文字链接，可以配置多种颜色，在这里我们不做实现，所以简单配置即可：

```
<el-link href="/" target="_blank" type="primary"><span style="font-size: 12px;">忘记密码</span></el-link>
```

（4）Element UI 的 button 组件

button 组件表示按钮，可以用 round 属性添加圆角矩形的样式：

```
<el-button size="mini" round type="primary">登录</el-button>
```

当用户在 input 组件输入数据时，我们需要将数据暂时保存下来，这里就需要用到 Vue 里面的绑定数据功能。在 Login.vue 文件里面的 script 部分中，添加 data 方法和相关属性，保存用户输入的信息。

```
export default {
  name: "Login",
  data() {
    return {
      ruleForm: {
        username: "",
        password: "",
        rememberMe: true,
      },
    };
  },
};
```

然后在组件上，使用 v-model 绑定相关数据属性，因为 Vue 是双向绑定的，也就是说当用户在邮箱输入框输入数据之后，“ruleForm.username”也就有了相应的值；反之，假定执行 ruleForm.username=“123” 之后，邮箱输入框也会显示 123，同时我们也可以对 button 组件绑定响应方法。比如，下面我们就对登录按钮绑定了 validForm 方法：

```
<el-form label-width="" label-position="left">
  <el-form-item label="" class="password-item">
    <el-input
      prefix-icon="el-icon-user-solid"
      placeholder="账号"
      v-model="ruleForm.username"
      size="mini"
    ></el-input>
  </el-form-item>
  <el-form-item label="" class="password-item">
    <el-input
      prefix-icon="el-icon-lock"
      placeholder="密码"
      show-password
      v-model="ruleForm.password"
      size="mini"
    ></el-input>
  </el-form-item>
  <p class="handle-password">
    <el-checkbox v-model="ruleForm.rememberMe">
      <span style="font-size: 12px; color: #409eff">记住我</span>
    </el-checkbox>
    <el-link href="/" target="_blank" type="primary"
      ><span style="font-size: 12px">忘记密码</span></el-link
    >
  </p>
  <p>
    <el-button size="mini" round @click="validForm" type="primary"
      >登录</el-button
    >
  </p>
</el-form>
```

同时修改`<script></script>`内代码，增加方法：

```
export default {
  name: "Login",
  data() {
    return {
      ruleForm: {
        username: "",
        password: "",
        rememberMe: true,
      },
    };
  },
  methods: {
      validForm(){

      }
  }
};
```

#### 2.2 完成登录前的前端校验

当用户点击登录按钮时，需要验证用户是否填写了账号和密码，所以添加 validForm 方法进行验证，如果账号和密码为空，就报出提示信息提示用户填写。提示方式我们采用 Element-UI 自带的 message 组件，具体提示方法为：

```
export default {
  name: "Login",
  ...
  methods: {
    validForm() {
      if (
        this.ruleForm.username.length === 0 ||
        this.ruleForm.password.length === 0
      ) {
        this.$message({
          message: "请输入账号和密码",
          type: "warning",
        });
      }
    },
  },
};
```

Message 详细使用可以参考：[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/message)。

## 4. 实现登陆功能

### 1 - 任务说明

**描述**：使用 axios 发送 http 请求，并处理登录结果。

**要求**：学习使用 axios 发送 post 请求，学习使用`$message`对正确的和错误的响应给与信息提示。

### 2 - 任务提示

#### 2.1 - 学习 HTTP 请求，使用 Axios 发送登录请求

接下来我们就要实现登录功能了，在登录时前端会向后端发送 HTTP 请求，相信大家都接触过 HTTP 请求相关知识，在这简单重温一下 HTTP 请求的概念。

HTTP 请求（HTTP Request）就是浏览器发送的数据报文，要求服务器根据请求内容进行回复，回复的内容就叫 HTTP 响应（HTTP Response）。

HTTP 请求分成 HTTP 动作，目标 URL、Header 和 Data。

HTTP 动作是初学者最容易搞错的内容，常用的 HTTP 动作分别有：

- **Get，获取数据**
- **Post，创建数据**
- **Delete，删除数据**
- **Put，更改数据**

HTTP 响应包含状态码、Header、数据，整体代表后端服务器的应答。在登录时，我们应该向后端发起 Post 请求，后端服务器应该返回状态码 200 表示登录正常，500 表示登录错误。

> 阅读这里详细了解 HTTP Request 和 Response，[HTTP Request 和 Response\_春天的早晨的博客-CSDN 博客](https://blog.csdn.net/mccand1234/article/details/54577413)。

接下来我们使用一开始安装的 Axios 发送请求，Axios 提供 get、post 等方法帮助我们完成请求的发送。

然后在 Login.vue 中，修改 validForm 方法，发送请求：

```
validForm() {
  if (
    this.ruleForm.username.length === 0 ||
    this.ruleForm.password.length === 0
  ) {
    this.$message({
      message: "请输入账号和密码",
      type: "warning",
    });
    return;
  }
  // http://localhost:12306/login 是后端服务处理登录的API
  this.$http
    .post("http://localhost:12306/login", {
      username: this.username,
      password: this.password,
    })
    .then((response) => {
      this.$message({
        message: "登录成功",
        type: "success",
      });
    })
    .catch((error) => {
      this.$message({
        message: "登录失败",
        type: "warning",
      });
    });
}
```

在上面的例子中，我们使用了`this.$http.post`发送登录请求，在 “then()” 方法里面是登录成功之后的逻辑，在“catch()”方法里面是登录失败之后的逻辑。

#### 2.2 - 启动后端服务器，响应前端请求

在这个项目中，我们使用 json-server 包来模拟后端服务器，帮助我们开发。下载 backend.zip 压缩包：[backend (1).zip](https://assets.jiker.com/_for_plus_sub_project/2023/0706/admin/M05yGojytxDUWzXP92Sy6a1M0HdyTyVn3YIxbGWW.zip)。解压缩后放入项目目录下，类似下图：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/iDD1nmPYlSFI4PAcyMjSvOfU2q4rSKYYBLr0gxJ3.png)

然后编辑 package.json 文件，在 script 中添加 start-backend-server 命令：

```
"scripts": {
   "serve": "vue-cli-service serve",
   "build": "vue-cli-service build",
   "lint": "vue-cli-service lint",
   "start-backend-server": "node ./backend/server.js"
}
```

`"node ./backend/server.js"`是运行 backend 下的 server.js，node 是 node.js 执行脚本文件的命令。

接下来新开启一个命令行窗口，在项目文件夹路径下运行命令 `npm run start-backend-server`，启动后端模拟服务器，看到输出信息：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/ljqudvBJWuve9GgJli0PljJoleBgvaeV6FV4jrTc.png)

用浏览器访问 [http://localhost:12306/hello](http://localhost:12306/hello，)，能看到 {“message”: “Hello”} 的话就说明后端服务启动成功了。

> 注意，要确保 npm run serve 和 npm run start-backend-serve 同时运行。然后你就能在页面中测试你的登录功能了。

### 3 - 课后练习

练习使用 axios 的 get、post、put 等功能。

## 5. 在浏览器保存登陆信息

### 1 - 任务说明

**描述**：使用浏览器 LocalStorage 保存登录信息。

**要求**：初步了解 Token 的知识，学习浏览器 LocalStorage 和 SessionStorage 的区别。

### 2 - 任务提示

#### 2.1 - 了解 Token 的知识

后端的服务器中，正确的用户名密码是’admin/password’，其他登录信息都会失败。当登录成功之后，服务器会返回下面的 json：

```
{
  "token": "89e38e0ca1c5857c5f848d49fcb825f72926635a",
  "user": { "id": "456", "name": "张三" }
}
```

其中的 Token 就是后端服务器给浏览器的一个凭证，用这个凭证就可以证明该用户已经登录过，因此，我们后面所有的请求都要带上这个 Token。Token 的形式有很多种，我们使用的是随机字符串，当然更加复杂的还有 json web token，看这里了解详细知识，[json web token 是用来做什么的? - 知乎](https://www.zhihu.com/question/36135526)。

#### 2.2 - 学习浏览器 LocalStorage 和 SessionStorage

我们需要将刚才获取的 Token 存放在浏览器中，以便后续使用，否则页面一旦刷新就找不到 Token 了。常用的浏览器存储有 LocalStorage 和 SessionStorage，它们都是存放 key-value 键值对的，区别是 LocalStorage 一直有有效期，而 SessionStorage 在关闭当前标签页或者浏览器之后内容就失效，显然 SessionStorage 更加安全，在这里我们作为练习用 LocalStorage 就可以了。

> 注意，因为 LocalStorage 长期有效，我们可以手动清除 LocalStorage 的值对登录页面进行多次测试。看这里了解更详细的 LocalStorage 资料，[localStorage 和 sessionStorage 区别 - 掘金](https://juejin.cn/post/6844903631091662855)。

#### 2.3 - 将 Token 存储在 LocalStorage 中

在 Login.vue 中，使用 localStorage.setItem 方法将信息存放在 localStorage 里面，修改登录方法如下：

```
validForm() {
  if (
    this.ruleForm.username.length === 0 ||
    this.ruleForm.password.length === 0
  ) {
    this.$message({
      message: "请输入账号和密码",
      type: "warning",
    });
    return;
  }
  // http://localhost:12306/login 是后端服务处理登录的API
  this.$http
    .post("http://localhost:12306/login", {
      username: this.ruleForm.username,
      password: this.ruleForm.password,
    })
    .then((response) => {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userId", response.data.user.id);
      localStorage.setItem("userName", response.data.user.name);
      this.$message({
        message: "登录成功",
        type: "success",
      });
    })
    .catch((error) => {
      this.$message({
        message: "登录失败",
        type: "warning",
      });
    });
}
```

在浏览器里查看 LocalStorage：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/ajhW2TY9r5Pz51hWGfd5TXxVhcqgALtAcMVS4GTL.png)

### 3 - 课后练习

练习使用 SessionStorage 存储 token 信息。

主要实现代码如下：

```
...
sessionStorage.setItem("token", response.data.token);
sessionStorage.setItem("userId", response.data.user.id);
sessionStorage.setItem("userName", response.data.user.name);
```

## 6. 登陆成功之后跳转至新页面

### 1 - 任务说明

**描述**：登录接口成功返回之后跳转到新页面。

**要求**：学习 Vue Router，完成新页面路由配置，设置好登录成功之后跳转至新页面。

### 2 - 任务提示

#### 2.1 - 新增 Home 页面

在 components 下创建 Home.vue 文件：

```
<template>
  <div class="home">Home Page</div>
</template>
<script>
export default {
  name: "Home",
};
</script>
```

在 main.js 添加对应的路由配置：

```
import Home from './components/Home'
...

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/home',
    component: Home
  },
  {
    path: '*',
    name: 'NotFound',
    component: NotFound
  }
]
```

#### 2.2 - 登录成功之后跳转到新页面

打开 Login.vue 文件，在登录成功之后的逻辑中加入 `this.$router.push('/home')`，这样就完成了跳转，查看 Vue Router 的介绍，[入门 | Vue Router](https://router.vuejs.org/zh/guide/)。

```
methods: {
  validForm() {
    if (
      this.ruleForm.username.length === 0 ||
      this.ruleForm.password.length === 0
    ) {
      this.$message({
        message: "请输入账号和密码",
        type: "warning",
      });
      return;
    }
    // http://localhost:12306/login 是后端服务处理登录的API
    this.$http
      .post("http://localhost:12306/login", {
        username: this.ruleForm.username,
        password: this.ruleForm.password,
      })
      .then((response) => {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userId", response.data.user.id);
        localStorage.setItem("userName", response.data.user.name);
        this.$message({
          message: "登录成功",
          type: "success",
        });
         this.$router.push("/home"); //跳转
      })
      .catch((error) => {
        this.$message({
          message: "登录失败",
          type: "warning",
        });
      });
  },
},
```

#### 2.3 - 配置路由信息，如果没有登录则跳转至登录页面

如果没有登录，那么访问任何页面都要跳转到登录页面，这就需要我们修改路由的配置信息，加上是否登录的判断。打开 main.js，添加下面代码，我们使用了 Vue Router 导航守卫，详细请看这里，[导航守卫 | Vue Router](https://router.vuejs.org/zh/guide/advanced/navigation-guards.html)。

```
const router = new VueRouter({
  mode: 'hash',
  routes
})

router.beforeEach((to, from, next)=> {
  let logined = localStorage.getItem('token');
  if (to.path == "/login") { //访问login页面
    if (!logined) {
      next(); //没有登录就正常访问login页面
    } else {
      next("/home"); //登录了就跳转到Home页面
    }
  } else { //访问的不是login页面
    if (!logined) { //没有登录就跳转到login页面
      next("/login");
    } else {
      next(); // 登陆了就正常访问
    }
  }
})
```

### 3 - 课后练习

练习使用 vue-router 的导航守卫。

## 7. 使用 Element UI 组件

### 1 - 任务说明

**描述**：使用 Element UI 组件库完成订单管理系统页面 UI。

**要求**：继续学习 Element UI，学习布局、menu 组件、progress 组件、dropdown 组件和 table 组件。

Home 页面完成后的整体预览效果：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/GPWpSas8ei9kybg7apmUoulJx6utRnxMiVWjTwku.png)

### 2 - 任务提示

#### 2.1 - 完成页面基本布局

我们首先修改 Home.vue，完成上、左右布局：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/G0VCEhIRQkqP6LheBdJDLogBhWWDMYtbBR47Bwzz.png)

#### 2.2 - 完成 Header 中的菜单栏

和我们刚才完成的登录菜单栏类似，使用`<el-menu>`组件完成，仍可参考[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/menu)。

```
<el-menu
  default-active="/"
  class="home-menu"
  mode="horizontal"
  text-color="#ffffff"
  active-text-color="#ffffff"
  :router="true"
  style="border: none; background: #409eff">
  <el-menu-item index="/">订单管理</el-menu-item>
  <el-menu-item index="/operation-center">处理中心</el-menu-item>
  <el-menu-item index="/platform">工作台</el-menu-item>
</el-menu>
```

除此之外，我们可以在 header 右边加上一个用户的名字，同时加入 dropdown 来完成退出功能，退出时只要删除 localStorage 就可以了，[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/dropdown)。

```
<div class="nav-right">
    <el-badge :value="12" class="item">
      <i class="el-icon-message"></i>
    </el-badge>
    <el-dropdown class="user-dropdown-link">
      <span class="username">
        {{username}}
        <i class="el-icon-arrow-down el-icon--right"></i>
      </span>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item
          icon="el-icon-delete-solid"
          @click.native="logout"
          >退出</el-dropdown-item
        >
      </el-dropdown-menu>
    </el-dropdown>
  </div>
```

增加 JavaScript 代码，增加 username 和 logout 方法：

```
export default {
  name: "Home",
  data() {
    return {
    };
  },
  computed: {
    username(){
      return localStorage.getItem("userName");
    },
  },
  methods: {
    logout(){
      localStorage.clear(); // 删除localStorage
      this.$router.push("/login"); //跳转到登录页面
    },
  },
};
```

完成之后类似这样，大家可能会发现我还在 dropdown 的左边加上了通知按钮，用的是 el-badge 实现的，[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/badge)，有兴趣的同学可以试一试，这里不要求大家一定实现出来。

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/T1uIuAjLLGro9VJfEBv3cSMAuLaZW5or6NWyj55P.png)

菜单栏整体参考代码：

```
<el-header class="header">
    <el-row>
        <el-col :span="4">
            <p class="nav-left">
                <i class="el-icon-grape"></i><span>订单管理系统</span>
            </p>
        </el-col>
        <el-col :span="17">
            <el-menu default-active="/" class="home-menu" mode="horizontal" text-color="#ffffff"
                active-text-color="#ffffff" :router="true" style="border: none; background: #409eff">
                <el-menu-item index="/">订单管理</el-menu-item>
                <el-menu-item index="/operation-center">处理中心</el-menu-item>
                <el-menu-item index="/platform">工作台</el-menu-item>
            </el-menu>
        </el-col>
        <el-col :span="3">
            <div class="nav-right">
                <el-badge :value="12" class="item">
                    <i class="el-icon-message"></i>
                </el-badge>
                <el-dropdown class="user-dropdown-link">
                    <span class="username">
                        {{username}}
                        <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item icon="el-icon-delete-solid" @click.native="logout">退出</el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>
            </div>
        </el-col>
    </el-row>
</el-header>
```

菜单栏参考 css：

```
.header {
  background-color: #409eff;
  height: 64px !important;
}
.header .nav-left,
.header .nav-right {
  display: flex;
  align-items: center;
}
.header .nav-left i {
  font-size: 30px;
  color: #fff;
}
.header .nav-left span {
  font-size: 16px;
  color: #fff;
}
.header .nav-right {
  height: 64px;
  justify-content: space-between;
}
.header .nav-right .el-icon-message {
  font-size: 24px;
  color: #fff;
}
.header .nav-right .username {
  color: #fff;
}
```

#### 2.3 - 完成左侧菜单栏

页面左侧同样是菜单栏，和 header 中的相比一个是水平的、一个是垂直的。我们在`<el-aside>`中添加`<el-menu>`：

```
<p class="menu-name">菜单</p>
<el-menu default-active="1" class="menu-vertical">
    <el-menu-item index="1">
        <i class="el-icon-s-data"></i>
        <span slot="title">整体数据</span>
    </el-menu-item>
    <el-menu-item index="2">
        <i class="el-icon-s-custom"></i>
        <span slot="title">客户管理</span>
    </el-menu-item>
    <el-menu-item index="3">
        <i class="el-icon-map-location"></i>
        <span slot="title">地址管理</span>
    </el-menu-item>
    <el-menu-item index="4">
        <i class="el-icon-s-management"></i>
        <span slot="title">区域管理</span>
    </el-menu-item>
    <el-menu-item index="5">
        <i class="el-icon-setting"></i>
        <span slot="title">部门管理</span>
    </el-menu-item>
    <el-menu-item index="6">
        <i class="el-icon-s-home"></i>
        <span slot="title">员工管理</span>
    </el-menu-item>
    <el-menu-item index="7">
        <i class="el-icon-setting"></i>
        <span slot="title">短信通知</span>
    </el-menu-item>
</el-menu>
```

参考 css：

```
.menu-name {
  border-right: solid 1px #e6e6e6;
  margin: 0;
  padding-bottom: 10px;
  padding-left: 60px;
  padding-top: 20px;
  font-weight: bold;
}
```

预览如下：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/qPKxlxROfV49SQCrTzIRX3OdB9kVq9J7ropWc8Fe.png)

#### 2.4 - 完成关键指标区域

接下来要对右边的内容区域进行划分，划分成两行。

第一行分成两列，每一列用`<el-card>`给页面添加两张白色的卡片，卡片上面放上不同类型的进度条表示不同的数据。

- el-card 参考[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/card)。
- el-progress 参考 [Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/progress)。

> 值得注意的是，通过添加方 moneyFormat，我们可以自定义 progress bar 中的文字：

```
<el-row :gutter="60">
    <el-col :span="12">
        <el-card class="box-card">
            <div slot="header">关键指标</div>
            <div class="progress">
                <el-progress class="progress-bar" :text-inside="true" :stroke-width="20" :percentage="20"
                    :format="(val) => moneyFormat(val, '回款率')" status="exception"></el-progress>
            </div>
            <div class="progress">
                <el-progress class="progress-bar" :text-inside="true" :stroke-width="20" :percentage="50"
                    :format="(val) => moneyFormat(val, '库存')"></el-progress>
            </div>
            <div class="progress">
                <el-progress class="progress-bar" :text-inside="true" :stroke-width="20" :percentage="80"
                    :format="(val) => moneyFormat(val, '满意率')" status="warning"></el-progress>
            </div>
            <div class="progress">
                <el-progress class="progress-bar" :text-inside="true" :stroke-width="20" :percentage="100"
                    :format="(val) => moneyFormat(val, '送达率')" status="success"></el-progress>
            </div>
        </el-card>
    </el-col>
    <el-col :span="12">
        <el-card class="box-card">
            <div slot="header">市场占有率</div>
            <el-progress type="dashboard" :width="180" :percentage="70"></el-progress>
        </el-card>
    </el-col>
</el-row>
```

上面 moneyFormat 定义如下：

```
methods: {
  ...
  moneyFormat(val, text) {
    return `${text} ${val}%`;
  }
}
```

预览如下：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/7de1vI9XYlMWWSTXTgYZheJ3MyO26Uto4qdelEmW.png)

#### 2.5 - 完成订单数据表格

第二行分成两列，每一列用`<el-table>`给页面添加表格。在 order 列表中，使用`<el-table>`进行数据展示，`el-table` 要求绑定数组对象才能进行数据展示。因此，我们要在对象的 data 方法中加入 orders，数据格式为数组。

```
export default {
  name: "Home",
  data() {
    return { orders: [] };
  },
  ...
}
```

然后绑定到 el-table 中，el-table 具体属性请看[Element - The world’s most popular Vue UI framework](https://element.eleme.cn/#/zh-CN/component/table)。

```
<el-table :data="orders" height="500" border stripe>
  <el-table-column prop="id" label="订单编号"></el-table-column>
  <el-table-column prop="date" label="日期"></el-table-column>
  <el-table-column prop="price" label="价格"></el-table-column>
  <el-table-column prop="user.name" label="姓名"></el-table-column>
  <el-table-column prop="address" label="地址"></el-table-column>
  <el-table-column prop="user.phone" label="电话"></el-table-column>
</el-table>
```

`<el-table-column>`中的 prop 属性的值就对应 orders 数组中的值的结构，比如上面的表格希望 orders 数组中的值最少具有以下结构：

```
{
      "id": 1856,
      "date": "2020-03-10T08:31:03.080Z",
      "price": "240.00",
      "address": "包 廖头市汪 栋",
      "user": {
        "name": "余 思",
        "phone": "3855-93516635"
      }
}
```

因为有两个 el-table，需要绑定两个数组，我们可以根据 order 中的 isReturn 属性创建两个 computed 属性，分别代表正常订单 normalOrder 和退款订单 returnOrder：

```
export default {
  name: "Home",
  data() {
    return {
        orders: []
    };
  },
  computed: {
    ...
    normalOrder(){
      return this.orders.filter(order => {
        return !order.isReturn;
      });
    },
    returnOrder(){
      return this.orders.filter(order => {
        return order.isReturn;
      });
    }
  },
  ...
};
```

分别绑定到两个 el-table 上：

```
<el-table :data="normalOrder" height="500" border stripe>...
<el-table :data="returnOrder" height="500" border stripe>...
```

整体完成后预览效果：

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/8bnqPP90Vy2xNINNihgWkHPW3Fi5orCF5TT4zCc3.png)

整体参考代码：

```
<template>
  <el-container>
    <el-header class="header">
      <el-row>
        <el-col :span="4">
          <p class="nav-left">
            <i class="el-icon-grape"></i><span>订单管理系统</span>
          </p>
        </el-col>
        <el-col :span="17">
          <el-menu
            default-active="/"
            class="home-menu"
            mode="horizontal"
            text-color="#ffffff"
            active-text-color="#ffffff"
            :router="true"
            style="border: none; background: #409eff"
          >
            <el-menu-item index="/">订单管理</el-menu-item>
            <el-menu-item index="/operation-center">处理中心</el-menu-item>
            <el-menu-item index="/platform">工作台</el-menu-item>
          </el-menu>
        </el-col>
        <el-col :span="3">
          <div class="nav-right">
            <el-badge :value="12" class="item">
              <i class="el-icon-message"></i>
            </el-badge>
            <el-dropdown class="user-dropdown-link">
              <span class="username">
                {{username}}
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item
                  icon="el-icon-delete-solid"
                  @click.native="logout"
                  >退出</el-dropdown-item
                >
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </el-col>
      </el-row>
    </el-header>
    <el-container>
      <el-aside width="200px">
        <p class="menu-name">菜单</p>
        <el-menu default-active="1" class="menu-vertical">
          <el-menu-item index="1">
            <i class="el-icon-s-data"></i>
            <span slot="title">整体数据</span>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-s-custom"></i>
            <span slot="title">客户管理</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-map-location"></i>
            <span slot="title">地址管理</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-s-management"></i>
            <span slot="title">区域管理</span>
          </el-menu-item>
          <el-menu-item index="5">
            <i class="el-icon-setting"></i>
            <span slot="title">部门管理</span>
          </el-menu-item>
          <el-menu-item index="6">
            <i class="el-icon-s-home"></i>
            <span slot="title">员工管理</span>
          </el-menu-item>
          <el-menu-item index="7">
            <i class="el-icon-setting"></i>
            <span slot="title">短信通知</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main>
        <el-row :gutter="60">
          <el-col :span="12">
            <el-card class="box-card">
              <div slot="header">关键指标</div>
              <div class="progress">
                <el-progress
                  class="progress-bar"
                  :text-inside="true"
                  :stroke-width="20"
                  :percentage="20"
                  :format="(val) => moneyFormat(val, '回款率')"
                  status="exception"
                ></el-progress>
              </div>
              <div class="progress">
                <el-progress
                  class="progress-bar"
                  :text-inside="true"
                  :stroke-width="20"
                  :percentage="50"
                  :format="(val) => moneyFormat(val, '库存')"
                ></el-progress>
              </div>
              <div class="progress">
                <el-progress
                  class="progress-bar"
                  :text-inside="true"
                  :stroke-width="20"
                  :percentage="80"
                  :format="(val) => moneyFormat(val, '满意率')"
                  status="warning"
                ></el-progress>
              </div>
              <div class="progress">
                <el-progress
                  class="progress-bar"
                  :text-inside="true"
                  :stroke-width="20"
                  :percentage="100"
                  :format="(val) => moneyFormat(val, '送达率')"
                  status="success"
                ></el-progress>
              </div>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card class="box-card">
              <div slot="header">市场占有率</div>
              <el-progress
                type="dashboard"
                :width="180"
                :percentage="70"
              ></el-progress>
            </el-card>
          </el-col>
        </el-row>
        <el-row :gutter="60">
          <el-col :span="12">
            <h2>正常订单</h2>
            <el-table :data="normalOrder" height="500" border stripe>
              <el-table-column prop="id" label="订单编号"></el-table-column>
              <el-table-column prop="date" label="日期"></el-table-column>
              <el-table-column prop="price" label="价格"></el-table-column>
              <el-table-column prop="user.name" label="姓名"></el-table-column>
              <el-table-column prop="address" label="地址"></el-table-column>
              <el-table-column prop="user.phone" label="电话"></el-table-column>
            </el-table>
          </el-col>
          <el-col :span="12">
            <h2>退款订单</h2>
            <el-table :data="returnOrder" height="500" border stripe>
              <el-table-column prop="id" label="订单编号"></el-table-column>
              <el-table-column prop="date" label="日期"></el-table-column>
              <el-table-column prop="price" label="价格"></el-table-column>
              <el-table-column prop="user.name" label="姓名"></el-table-column>
              <el-table-column prop="address" label="地址"></el-table-column>
              <el-table-column prop="user.phone" label="电话"></el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-main>
    </el-container>
  </el-container>
</template>
<script>
export default {
  name: "Home",
  data() {
    return {
        orders: []
    };
  },
  computed: {
    username(){
      return localStorage.getItem("userName");
    },
    normalOrder(){
      return this.orders.filter(order => {
        return !order.isReturn;
      });
    },
    returnOrder(){
      return this.orders.filter(order => {
        return order.isReturn;
      });
    }
  },
  methods: {
    logout(){
      localStorage.clear(); // 删除localStorage
      this.$router.push("/login"); //跳转到登录页面
    },
    moneyFormat(val, text) {
      return `${text} ${val}%`;
    }
  }
};
</script>
<style scoped>
.header {
  background-color: #409eff;
  height: 64px !important;
}
.header .nav-left,
.header .nav-right {
  display: flex;
  align-items: center;
}
.header .nav-left i {
  font-size: 30px;
  color: #fff;
}
.header .nav-left span {
  font-size: 16px;
  color: #fff;
}
.header .nav-right {
  height: 64px;
  justify-content: space-between;
}
.header .nav-right .el-icon-message {
  font-size: 24px;
  color: #fff;
}
.header .nav-right .username {
  color: #fff;
}
.menu-name {
  border-right: solid 1px #e6e6e6;
  margin: 0;
  padding-bottom: 10px;
  padding-left: 60px;
  padding-top: 20px;
  font-weight: bold;
}
.progress + .progress {
  margin-top: 35px;
}
</style>
```

### 3 - 课后练习

练习使用 progress 组件和 dropdown 组件。

## 8. 获取后端表格数据

### 1 - 任务说明

**描述**：前端发起请求获取后端数据，然后显示到订单表格中。

**要求**：学习 Vue 组件的生命周期，在生命周期钩子方法中发起请求获取数据，巩固 el-table 数据赋值。

### 2 - 任务提示

#### 2.1 - 学习 Vue 组件的生命周期

每一个组件从创建到消亡都符合 Vue 的生命周期图示，同时提供了一些生命周期钩子方法让开发者可以更方便地操作组件。下图是生命周期图示，具体查看这里，[Vue 生命周期图示解析 - 掘金](https://juejin.cn/post/6844903861782577159)。

![image.png](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/pf10e8Fc8ADBEeBJ6aoXvntNQ5weTfRb2VIirYMO.png)

#### 2.2 - 在生命周期钩子函数中发起请求获取数据

我们希望在页面打开的时候，向后台发起请求，获取所有订单数据，然后显示在两个表格中。一般来说，我们希望在组件还没有出现在页面上的时候就发起请求，这样对用户来说体验会更好。

打开 Home.vue，添加 created 方法，我们利用 axios 发送请求。注意获取数据的请求应该是 get，同时 url 是 [http://localhost:12306/api/orders](http://localhost:12306/api/orders，)，后端要求附加之前获得的 token 表示已经登录，所以我们要添加 headers，符合 “{Authroization: Bearer XXX}” 这样的格式才会通过后端服务器的登录校验。请求成功之后，返回的数据放入 orders 数组中，Vue 会自动检测到数据的变化，同时刷新页面。

```
export default {
  name: "Home",
  data() {
    return {
      orders: [],
    };
  },
  ...
  created(){
    this.$http
      .get("http://localhost:12306/api/orders", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((response) => {
        this.orders = response.data;
      });
  },
};
```

订单数据预览图如下：

![img](https://assets.jiker.com/_for_plus_sub_project/2022/0519/admin/y6zCiB1vFwt0CdH37kdKFMZajSiXP7AMAqTxFSax.png)

### 3 - 课后练习

练习使用 Vue 不同生命周期函数。
