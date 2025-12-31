# 字体文件目录

请在此目录下放置项目所需的字体文件，支持以下格式：
- .woff
- .woff2
- .ttf
- .eot

## 使用示例

```scss
@font-face {
  font-family: 'CustomFont';
  src: url('./fonts/custom-font.woff2') format('woff2'),
       url('./fonts/custom-font.woff') format('woff');
  font-weight: normal;
  font-style: normal;
}
``` 