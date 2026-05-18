        // ─── TAB SWITCHING ───
        function switchTab(tab) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
            document.getElementById(`tab-${tab}`).classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // ─── FOR LOOP DEMO ───
        function runLoop() {
            const s = parseInt(document.getElementById('loop-start').value) || 0;
            const e = parseInt(document.getElementById('loop-stop').value) || 5;
            const st = parseInt(document.getElementById('loop-step').value) || 1;
            document.getElementById('disp-start').textContent = s;
            document.getElementById('disp-stop').textContent = e;
            document.getElementById('disp-step').textContent = st;
            const out = document.getElementById('loop-output');
            out.innerHTML = '';
            let nums = [];
            for (let i = s; i < e; i += Math.max(st, 1)) nums.push(i);
            if (nums.length > 50) {
                out.innerHTML =
                    '<span style="color:var(--muted);font-family:var(--mono);font-size:12px">// terlalu banyak iterasi, kurangi range</span>';
                return;
            }
            nums.forEach((n, idx) => {
                const b = document.createElement('div');
                b.className = 'loop-bubble';
                b.textContent = n;
                b.style.animationDelay = (idx * 40) + 'ms';
                out.appendChild(b);
            });
        }

        // ─── COUNTER VARIABLE DEMO ───
        function runCounter() {
            const start = parseInt(document.getElementById('ctr-start').value) || 0;
            const end   = parseInt(document.getElementById('ctr-end').value) || 5;
            const mode  = document.getElementById('ctr-mode').value;
            const out   = document.getElementById('ctr-output');
            const preview = document.getElementById('ctr-code-preview');
            out.innerHTML = '';

            const nums = [];
            if (mode === 'inc') {
                for (let i = start; i <= end; i++) nums.push(i);
                preview.innerHTML =
                    `<span class="var2">counter</span> = <span class="num">${start}</span><br>` +
                    `<span class="kw">while</span> <span class="var2">counter</span> &lt;= <span class="num">${end}</span>:<br>` +
                    `&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">print</span>(<span class="var2">counter</span>)<br>` +
                    `&nbsp;&nbsp;&nbsp;&nbsp;<span class="var2">counter</span> += <span class="num">1</span> <span class="cm"># increment</span>`;
            } else {
                for (let i = start; i >= end; i--) nums.push(i);
                preview.innerHTML =
                    `<span class="var2">counter</span> = <span class="num">${start}</span><br>` +
                    `<span class="kw">while</span> <span class="var2">counter</span> &gt;= <span class="num">${end}</span>:<br>` +
                    `&nbsp;&nbsp;&nbsp;&nbsp;<span class="fn">print</span>(<span class="var2">counter</span>)<br>` +
                    `&nbsp;&nbsp;&nbsp;&nbsp;<span class="var2">counter</span> -= <span class="num">1</span> <span class="cm"># decrement</span>`;
            }

            if (nums.length > 50) {
                out.innerHTML = '<span style="color:var(--muted);font-family:var(--mono);font-size:12px">// terlalu banyak nilai, kurangi rentang</span>';
                return;
            }
            nums.forEach((n, idx) => {
                const b = document.createElement('div');
                b.className = 'loop-bubble';
                b.textContent = n;
                b.style.animationDelay = (idx * 60) + 'ms';
                out.appendChild(b);
            });
        }

        // ─── ARRAY 1D ───
        const data1d = [10, 20, 30, 40, 50, 60];
        (function build1d() {
            const cellCont = document.getElementById('arr1d-cells');
            const idxCont = document.getElementById('arr1d-indices');
            data1d.forEach((v, i) => {
                const c = document.createElement('div');
                c.className = 'arr-cell';
                c.textContent = v;
                c.onclick = () => highlightCell(i);
                c.onmouseenter = () => showTooltip1d(i);
                cellCont.appendChild(c);
                const ix = document.createElement('div');
                ix.className = 'arr-index';
                ix.textContent = i;
                idxCont.appendChild(ix);
            });
        })();

        function highlightCell(i) {
            document.querySelectorAll('.arr-cell').forEach((c, j) => c.classList.toggle('active', j === i));
            showTooltip1d(i);
        }

        function showTooltip1d(i) {
            const t = document.getElementById('arr1d-tooltip');
            t.innerHTML =
                `<span style="color:#a78bfa">data</span>[<span style="color:#f78c6c">${i}</span>] = <span style="color:#c3e88d">${data1d[i]}</span> &nbsp;|&nbsp; <span style="color:var(--muted)">indeks negatif:</span> <span style="color:#a78bfa">data</span>[<span style="color:#f78c6c">${i - data1d.length}</span>]`;
        }

        // ─── ARRAY 2D ───
        const data2d = [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9]
        ];
        (function build2d() {
            const cont = document.getElementById('arr2d-cells');
            const rl = document.getElementById('arr2d-rlabel');
            const ci = document.getElementById('arr2d-colindex');
            
            // Clear any inline styles that mess up alignment
            rl.style.paddingTop = '0';
            
            // Add a placeholder to the top of row labels to offset the column labels height
            const placeholder = document.createElement('div');
            placeholder.style.height = '28px'; // approx col label height (12px text + 8px gap)
            rl.appendChild(placeholder);
            
            data2d.forEach((row, r) => {
                const rowDiv = document.createElement('div');
                rowDiv.className = 'arr-2d-row';
                row.forEach((v, c) => {
                    const cell = document.createElement('div');
                    cell.className = 'arr-2d-cell';
                    cell.textContent = v;
                    cell.onclick = () => {
                        document.getElementById('arr2d-tooltip').innerHTML =
                            `<span style="color:#a78bfa">matrix</span>[<span style="color:#f78c6c">${r}</span>][<span style="color:#f78c6c">${c}</span>] = <span style="color:#c3e88d">${v}</span> &nbsp;&nbsp; row: ${r}, col: ${c}`;
                    };
                    rowDiv.appendChild(cell);
                });
                cont.appendChild(rowDiv);
                
                const label = document.createElement('div');
                label.className = 'arr-2d-rlabel';
                label.textContent = `[${r}]`;
                rl.appendChild(label);
            });
            data2d[0].forEach((_, c) => {
                const ix = document.createElement('div');
                ix.className = 'arr-2d-clabel';
                ix.textContent = `[${c}]`;
                ci.appendChild(ix);
            });
        })();

        // ─── ARRAY 3D ───
        (function build3d() {
            const wrap = document.getElementById('arr3d-wrap');
            // Adjust height to reduce whitespace below and add top margin
            wrap.style.cssText = 'position: relative; height: 200px; margin-top: 40px; perspective: 1200px; display: flex; align-items: center; justify-content: center; overflow: visible;';
            const cube = [
                [
                    [1, 2, 3],
                    [4, 5, 6]
                ],
                [
                    [7, 8, 9],
                    [10, 11, 12]
                ]
            ];
            
            // Adjust rotation for a clearer view
            const scene = document.createElement('div');
            scene.style.cssText = 'position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateX(55deg) rotateZ(-35deg); display: flex; justify-content: center; align-items: center; margin-top: 20px;';
            wrap.appendChild(scene);
            
            cube.forEach((layer, l) => {
                const layerDiv = document.createElement('div');
                // Increase Z distance so layers don't overlap as much
                const zOffset = l * 90;
                layerDiv.style.cssText =
                    `position:absolute; transform: translateZ(${zOffset}px); display:grid; grid-template-columns:repeat(3,55px); grid-template-rows:repeat(2,55px); gap:8px; background:rgba(255,255,255,0.4); backdrop-filter: blur(4px); border:2px solid rgba(124,58,237,0.4); border-radius:12px; padding:12px; box-shadow: 0 20px 40px rgba(124,58,237,0.1); transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);`;
                
                // Removed layer hover effect so it doesn't block top layers
                    
                layer.forEach((row, r) => {
                    row.forEach((v, c) => {
                        const cell = document.createElement('div');
                        // Use a solid background for cells so numbers don't clash with layers below
                        cell.style.cssText =
                            `background:#ffffff; border:2px solid rgba(124,58,237,0.5); border-radius:8px; display:flex; align-items:center; justify-content:center; font-family:var(--mono); font-size:16px; font-weight: 700; color:var(--accent-array); transition: all 0.2s ease; cursor: pointer; box-shadow: 0 4px 6px rgba(124,58,237,0.05);`;
                        
                        cell.onmouseenter = () => {
                            cell.style.background = 'var(--accent-array)';
                            cell.style.color = '#ffffff';
                            cell.style.transform = 'translateZ(15px)';
                            cell.style.boxShadow = '0 10px 20px rgba(124,58,237,0.3)';
                            cell.style.borderColor = 'var(--accent-array)';
                        };
                        cell.onmouseleave = () => {
                            cell.style.background = '#ffffff';
                            cell.style.color = 'var(--accent-array)';
                            cell.style.transform = 'translateZ(0)';
                            cell.style.boxShadow = '0 4px 6px rgba(124,58,237,0.05)';
                            cell.style.borderColor = 'rgba(124,58,237,0.5)';
                        };
                            
                        cell.textContent = v;
                        layerDiv.appendChild(cell);
                    });
                });
                scene.appendChild(layerDiv);
            });
        })();

        // ─── SLICE DEMO ───
        const sliceWord = "P R O G R A M M E R".split(" ");

        function buildSlice() {
            const cc = document.getElementById('slice-chars');
            const ic = document.getElementById('slice-indices');
            cc.innerHTML = '';
            ic.innerHTML = '';
            sliceWord.forEach((ch, i) => {
                const c = document.createElement('div');
                c.className = 'slice-char';
                c.textContent = ch;
                cc.appendChild(c);
                const ix = document.createElement('div');
                ix.className = 'slice-idx';
                ix.textContent = i;
                ic.appendChild(ix);
            });
        }

        function updateSlice() {
            let s = parseInt(document.getElementById('slice-start').value) || 0;
            let e = parseInt(document.getElementById('slice-stop').value) || 10;
            let st = parseInt(document.getElementById('slice-step').value) || 1;
            s = Math.max(0, Math.min(s, sliceWord.length));
            e = Math.max(0, Math.min(e, sliceWord.length));
            st = Math.max(1, st);
            let result = [];
            document.querySelectorAll('.slice-char').forEach((el, i) => {
                let selected = (i >= s && i < e && (i - s) % st === 0);
                el.classList.toggle('selected', selected);
                if (selected) result.push(sliceWord[i]);
            });
            document.getElementById('slice-output').innerHTML =
                `<span style="color:var(--muted);font-size:11px">teks[${s}:${e}:${st}] → </span>"${result.join('')}"`;
        }
        buildSlice();
        updateSlice();

        // ─── ARRAY OPERATIONS DEMO ───
        function arrOp(btn, op) {
            document.querySelectorAll('.str-btn.array').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const rawInput = document.getElementById('arr-input').value;
            const val = parseFloat(document.getElementById('arr-val').value);
            const valInt = parseInt(document.getElementById('arr-val').value);

            // Parse list from input
            let arr = rawInput.split(',').map(s => {
                const n = parseFloat(s.trim());
                return isNaN(n) ? s.trim() : n;
            }).filter(s => s !== '');

            const codeEl  = document.getElementById('arr-op-code');
            const outEl   = document.getElementById('arr-op-output');

            let codeHTML = '', result = '', newArr = null;

            switch(op) {
                case 'append':
                    newArr = [...arr, val];
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">my_list</span>.<span class="fn">append</span>(<span class="num">${val}</span>)<br><span class="fn">print</span>(my_list)`;
                    result   = JSON.stringify(newArr);
                    break;
                case 'insert':
                    newArr = [val, ...arr];
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">my_list</span>.<span class="fn">insert</span>(<span class="num">0</span>, <span class="num">${val}</span>)<br><span class="fn">print</span>(my_list)`;
                    result   = JSON.stringify(newArr);
                    break;
                case 'remove':
                    newArr = arr.filter((x, i) => { if(x == val && !newArr) { return false; } return true; });
                    // Use indexOf to remove first occurrence
                    const ri = arr.indexOf(val);
                    if (ri === -1) {
                        newArr = arr;
                        result = `ValueError: ${val} tidak ada di list`;
                    } else {
                        newArr = [...arr]; newArr.splice(ri, 1);
                        result = JSON.stringify(newArr);
                    }
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">my_list</span>.<span class="fn">remove</span>(<span class="num">${val}</span>)<br><span class="fn">print</span>(my_list)`;
                    break;
                case 'pop':
                    newArr = [...arr];
                    const popped = newArr.pop();
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="var2">x</span> = <span class="fn">my_list</span>.<span class="fn">pop</span>()<br><span class="fn">print</span>(x, my_list)`;
                    result   = `Popped: ${popped} → List: ${JSON.stringify(newArr)}`;
                    break;
                case 'sort':
                    newArr = [...arr].sort((a,b) => a - b);
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">my_list</span>.<span class="fn">sort</span>()<br><span class="fn">print</span>(my_list)`;
                    result   = JSON.stringify(newArr);
                    break;
                case 'reverse':
                    newArr = [...arr].reverse();
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">my_list</span>.<span class="fn">reverse</span>()<br><span class="fn">print</span>(my_list)`;
                    result   = JSON.stringify(newArr);
                    break;
                case 'len':
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">print</span>(<span class="fn">len</span>(my_list))`;
                    result   = `len(my_list) = ${arr.length}`;
                    break;
                case 'index':
                    const idx = arr.indexOf(val);
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">print</span>(my_list.<span class="fn">index</span>(<span class="num">${val}</span>))`;
                    result   = idx === -1 ? `ValueError: ${val} tidak ada di list` : `index(${val}) = ${idx}`;
                    break;
                case 'count':
                    const cnt = arr.filter(x => x == val).length;
                    codeHTML = `my_list = ${JSON.stringify(arr)}<br><span class="fn">print</span>(my_list.<span class="fn">count</span>(<span class="num">${val}</span>))`;
                    result   = `count(${val}) = ${cnt}`;
                    break;
            }

            codeEl.innerHTML = `<span class="cb-label">PYTHON</span>${codeHTML}`;
            outEl.textContent = result;

            // Update the input to reflect new state if list changed
            if (newArr) document.getElementById('arr-input').value = newArr.join(', ');
        }

        // ─── STRING DEMO ───
        let currentStrOp = 'upper';

        function strOp(btn, op) {
            document.querySelectorAll('.str-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentStrOp = op;
            applyStrOp();
        }
        document.getElementById('str-input').addEventListener('input', applyStrOp);

        function applyStrOp() {
            const val = document.getElementById('str-input').value;
            let out = '';
            switch (currentStrOp) {
                case 'upper':
                    out = `"${val.toUpperCase()}"`;
                    break;
                case 'lower':
                    out = `"${val.toLowerCase()}"`;
                    break;
                case 'len':
                    out = `len("${val}") = ${val.length}`;
                    break;
                case 'reverse':
                    out = `"${val.split('').reverse().join('')}"`;
                    break;
                case 'split':
                    out = JSON.stringify(val.split(' '));
                    break;
                case 'count_a':
                    out = `count("a") = ${(val.match(/a/gi)||[]).length}`;
                    break;
                case 'find_a':
                    out = `find("a") = ${val.toLowerCase().indexOf('a')}`;
                    break;
                case 'title':
                    out = `"${val.replace(/\b\w/g,c=>c.toUpperCase())}"`;
                    break;
            }
            document.getElementById('str-output').textContent = out;
        }
        applyStrOp();

        // ─── ESCAPE CHAR DEMO ───
        function updateEscapeDemo() {
            const input = document.getElementById('esc-input');
            if (!input) return;
            const val = input.value;
            document.getElementById('esc-raw-output').textContent = val;
            
            // Replace literal escape sequences with actual characters for rendering
            let rendered = val.replace(/\\n/g, '\n')
                              .replace(/\\t/g, '\t')
                              .replace(/\\"/g, '\"')
                              .replace(/\\'/g, '\'')
                              .replace(/\\\\/g, '\\');
                              
            document.getElementById('esc-render-output').textContent = rendered;
        }
        const escInput = document.getElementById('esc-input');
        if (escInput) {
            escInput.addEventListener('input', updateEscapeDemo);
            updateEscapeDemo(); // Initial render
        }
