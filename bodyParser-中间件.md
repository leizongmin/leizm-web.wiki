## 基本用法

内置的 `bodyParser` 中已经包含了解析常见 Content-Type 的中间件，其中包含：

* `json` 解析 application/json，基于模块[body-parser](https://www.npmjs.com/package/body-parser)
* `text` 解析 text/plain，基于模块 [body-parser](https://www.npmjs.com/package/body-parser)
* `urlencoded` 解析 application/x-www-form-urlencoded，基于模块 [body-parser](https://www.npmjs.com/package/body-parser)
* `raw` 解析 application/octet-stream，基于模块 [body-parser](https://www.npmjs.com/package/body-parser)
* `multipart` 解析 multipart/form-data ，基于模块 [busboy](https://www.npmjs.com/package/busboy)

以下为使用方法：

```typescript
import { Application, component } from "@leizm/web";

const app = new Application();

// 以下中间件基于 body-parser 模块实现
// 初始化参数用法可以参考 https://www.npmjs.com/package/body-parser
app.use("/", component.bodyParser.json());
app.use("/", component.bodyParser.text());
app.use("/", component.bodyParser.urlencoded());
app.use("/", component.bodyParser.raw());

// 以下中间件基于 busboy 模块实现
// 初始化参数用法可以参考 https://www.npmjs.com/package/busboy
app.use("/", component.bodyParser.multipart());

app.use("/", async function (ctx) {
  // body 数据可以通过 ctx.request.body 获取
  console.log(ctx.request.body);
  // files 数据可以通过 ctx.request.files 获取
  console.log(ctx.request.files);
  ctx.end();
});
```

## 解析 multipart

`bodyParser.multipart` 的初始化参数包含 `smallFileSize` 选项：

* 其表示小文件尺寸，比如 `1024` 表示 1KB，默认值为 0（表示全部文件都存储于临时文件夹）
* 当上传文件的尺寸小于或等于此值时，文件内容会直接存储于内存中，通过 `buffer` 属性取得文件内容
* 当上传文件的尺寸大于此值时，文件会存储于系统临时文件夹中，通过 `path` 属性取得文件路径

另外，建议不要在全局引用 `bodyParser.multipart` 中间件，而是在需要解析 `multipart/form-data` 类型的数据时通过调用 `ctx.request.parseMultipart()` 方法来解析：

```typescript
app.use("/", async function (ctx) {
  // 解析 multipart/form-data
  const { body, files } = await ctx.request.parseMultipart({ smallFileSize: 1024 * 100 });
  console.log(body, files);
  for (const n of files) {
    const file = files[n];
    if (file.path) {
      console.log("%s 文件路径：%s", n, file.path);
    } else {
      console.log("%s 文件内容：%s", n, file.buffer);
    }
  }
});
```
