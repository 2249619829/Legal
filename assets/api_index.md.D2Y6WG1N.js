import{c as a,Q as d,j as e,m as n}from"./chunks/framework.Dmnfworu.js";const u=JSON.parse('{"title":"API 总览","description":"","frontmatter":{},"headers":[],"relativePath":"api/index.md","filePath":"api/index.md"}'),s={name:"api/index.md"};function o(p,t,c,l,r,i){return d(),e("div",null,[...t[0]||(t[0]=[n(`<h1 id="api-总览" tabindex="-1">API 总览 <a class="header-anchor" href="#api-总览" aria-label="Permalink to &quot;API 总览&quot;">​</a></h1><h2 id="基础信息" tabindex="-1">基础信息 <a class="header-anchor" href="#基础信息" aria-label="Permalink to &quot;基础信息&quot;">​</a></h2><table tabindex="0"><thead><tr><th>项目</th><th>值</th></tr></thead><tbody><tr><td>Base URL</td><td><code>http://localhost:8000</code></td></tr><tr><td>协议</td><td>HTTP/1.1</td></tr><tr><td>认证</td><td>无（当前版本）</td></tr><tr><td>Content-Type</td><td><code>application/json</code>（除文件上传外）</td></tr></tbody></table><h2 id="端点列表" tabindex="-1">端点列表 <a class="header-anchor" href="#端点列表" aria-label="Permalink to &quot;端点列表&quot;">​</a></h2><table tabindex="0"><thead><tr><th>方法</th><th>路径</th><th>说明</th></tr></thead><tbody><tr><td>GET</td><td><code>/api/health</code></td><td>健康检查</td></tr><tr><td>POST</td><td><code>/api/chat</code></td><td>对话（SSE 流式）</td></tr><tr><td>POST</td><td><code>/api/upload</code></td><td>上传文件</td></tr><tr><td>GET</td><td><code>/api/threads</code></td><td>获取会话列表</td></tr><tr><td>GET</td><td><code>/api/threads/{id}/history</code></td><td>获取会话历史</td></tr><tr><td>DELETE</td><td><code>/api/threads/{id}</code></td><td>删除会话</td></tr></tbody></table><h2 id="sse-事件格式" tabindex="-1">SSE 事件格式 <a class="header-anchor" href="#sse-事件格式" aria-label="Permalink to &quot;SSE 事件格式&quot;">​</a></h2><p><code>POST /api/chat</code> 返回 <code>text/event-stream</code>，事件类型：</p><table tabindex="0"><thead><tr><th>事件</th><th>数据格式</th><th>说明</th></tr></thead><tbody><tr><td><code>thought</code></td><td><code>{&quot;content&quot;: &quot;...&quot;}</code></td><td>LLM 思考过程</td></tr><tr><td><code>tool_start</code></td><td><code>{&quot;name&quot;: &quot;tool_name&quot;}</code></td><td>工具调用开始</td></tr><tr><td><code>tool_end</code></td><td><code>{&quot;name&quot;: &quot;...&quot;, &quot;output&quot;: ...}</code></td><td>工具调用结果</td></tr><tr><td><code>token</code></td><td>纯文本</td><td>最终回答的流式 token</td></tr><tr><td><code>error</code></td><td><code>{&quot;message&quot;: &quot;...&quot;}</code></td><td>错误信息</td></tr><tr><td><code>done</code></td><td>空</td><td>流结束标记</td></tr></tbody></table><p>示例事件流：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>event: thought</span></span>
<span class="line"><span>data: {&quot;content&quot;: &quot;正在调用 legal_search 检索相关法律信息...&quot;}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: tool_start</span></span>
<span class="line"><span>data: {&quot;name&quot;: &quot;legal_search&quot;}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: tool_end</span></span>
<span class="line"><span>data: {&quot;name&quot;: &quot;legal_search&quot;, &quot;output&quot;: {&quot;status&quot;: &quot;found&quot;, &quot;results&quot;: [...]}}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: token</span></span>
<span class="line"><span>data: 根据</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: token</span></span>
<span class="line"><span>data: 《民法典》</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: token</span></span>
<span class="line"><span>data: 第七百</span></span>
<span class="line"><span></span></span>
<span class="line"><span>event: done</span></span>
<span class="line"><span>data:</span></span></code></pre></div>`,10)])])}const q=a(s,[["render",o]]);export{u as __pageData,q as default};
