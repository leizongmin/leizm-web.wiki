* `ctx.request.req` 为原始的 `req` 对象
* `ctx.response.res` 为原始的 `res` 对象
* 此两个对象未做任何修改，可兼容任何支持内置模块 `http.Server` 的程序

```typescript
// 自己实现一个 JSON body parser
app.use(function (ctx) {
  // 判断 Content-Type 是否为 application/json
  const type = ctx.request.getHeader('content-type');
  if (!type || String(type).toLowerCase().indexOf('application/json') === -1) {
    return ctx.next();
  }
  // 通过 data 和 end 事件获取请求 body 的内容
  const list: Buffer[] = [];
  ctx.request.req.on('data', chunk => list.push(chunk as Buffer));
  ctx.request.req.on('end', () => {
    // 通过 JSON.parse() 解析 body，并且保存到 ctx.request.body
    try {
      ctx.request.body = JSON.parse(Buffer.concat(list).toString());
    } catch (err) {
      return ctx.next(err);
    }
    ctx.next();
  });
});
```
