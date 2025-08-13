



//  <---- tick color change --->


document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.bb')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})



// <---background change --->

// document.querySelector('.unselect').addEventListener("click" , function(){
//     const defalt = document.querySelector('.select')
//     if(defalt){
//         defalt.classList.add('highlight-gender')
//     }
   
// })

// document.querySelectorAll('.filter-plane li').forEach(item => {
//     item.addEventListener('click', function() {
//         document.querySelectorAll('.filter-plane li').forEach(el => {
//             el.classList.remove('backcolor');
//         });
//         this.classList.add('backcolor')
        
//     })
// })

document.querySelectorAll('.filter-plane li').forEach(item => {
    item.addEventListener('click', function(){
        document.querySelectorAll('.filter-plane li').forEach(el => {
            el.classList.remove('backcolor')
        })
        this.classList.add('backcolor')

        if(this.classList.contains('unselect')){
            const deff = document.querySelector('.select')
            if(deff) {
                deff.classList.add('highlight-gender')
                // deff.classList.add('unselect')
            }
        }
    })
})

//  <-- categories html page --->
document.getElementById("Categories").addEventListener("click",function() {
    document.getElementById("col-2-3").innerHTML = `
        <ul class="filterop">
            
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="dresses">
                            <div class="checkind"></div>

                            
                            <span class="bb">Dresses</span>
                            <span class="pul-right">255960</span>
                    </label>
                </li>
                <li class="ntmlval" style="border-bottom:none">
                    <label class="checkBox">
                        <input type="checkbox" value="dresses">
                            <div class="checkind"></div>

                            
                            <span class="bb" >Ethnic dresses</span>
                            <span class="pul-right">14676</span>
                    </label>
                </li>
            
        </ul>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.bb')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})
});       
//  <--- gender -->
document.getElementById("Gender").addEventListener("click", function(){
    document.getElementById("col-2-3").innerHTML = `
        
                    <ul class="filterop">
                        <div>
                            <li class="ntmlval">
                                <label class="checkBox">
                                    <input type="checkbox" name="filtervalue" value="boys">
                                    <div class="checkind">
                                    </div>
                                    <span class="bb">Boys</span>
                                    <span class="pul-right">1053</span>
                                </label>
                            </li>
                            <li class="ntmlval">
                                <label class="checkBox">
                                    <input type="checkbox" name="filtervalue" value="girls">
                                    <div class="checkind"></div>
                                    <span class="bb">Girls</span> 
                                    <span class="pul-right">64080</span>
                                </label>
                            </li>
                            <li class="ntmlval" id="women">
                                <label class="checkBox">
                                    <input type="checkbox" name="filtervalue" value="women">
                                    <div class="checkind"></div>
                                    <span class="bb">Women</span> 
                                    <span class="pul-right">207179</span>
                                </label>
                            </li>
                        </div>
                    </ul>
                
    `;
    
})
// <---size---->
document.getElementById("Size").addEventListener("click",function(){
    document.getElementById("col-2-3").innerHTML = `
        <div class="ripp-cnt">
            <div class="clntsearch">
                <img src="icon/svgexport-7.svg" height="14" width="14" class="usrch">
                <input class="input-search" type="text" placeholder="Search by Size" >
            </div>
            <div class="tripple"></div>
            <ul class="filterop">
                <div>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">3xs</div>
                            <span class="pul-right">162</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xxs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xxs</div>
                            <span class="pul-right">4850</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xs</div>
                            <span class="pul-right">66910</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xs/s">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xs/s</div>
                            <span class="pul-right">103</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="S">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">S</div>
                            <span class="pul-right">149986</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="S/m">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">S/m</div>
                            <span class="pul-right">302</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="M">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">M</div>
                            <span class="pul-right">150541</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="M/l">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">M/l</div>
                            <span class="pul-right">339</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="L">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">L</div>
                            <span class="pul-right">144894</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="L/xl">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">L/xl</div>
                            <span class="pul-right">280</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xl">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xl</div>
                            <span class="pul-right">128390</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xl/xxl">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xl/xxl</div>
                            <span class="pul-right">71</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Xxs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Xxs</div>
                            <span class="pul-right">4850</span>
                        </label>
                    </li>
                </div>
            </ul>
        </div>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
        merge.addEventListener('click',function(e){
            e.preventDefault()
            const checkindDiv = this.querySelector('.checkind');
            if(checkindDiv){
                checkindDiv.classList.toggle('active');
            }

            const textSpan = this.querySelector('.flrsze')
            if(textSpan){
                textSpan.classList.toggle('chhhh')
            }
        })
    })
})

// document.getElementById("Size").addEventListener("click",function(){
//     const sizes = [
//         {name: "3Xs", count: 162},
//         {name: "Xxs", count: 4850},
//         {name: "Xs", count: 66910},
//         {name: "Xs/s", count: 103},
//         {name: "S", count: 149986},
//         {name: "S/m", count:302},
//         {name: "M", count:150541},
//         {name: "M/l",count:339},
//         {name:"L", count:144894},
        
//     ];
//     const container = `
//         <div class="ripp-cnt">
//             <div class="clntsearch">
//                 <img src="icon/svgexport-7.svg" height="14" width="14" class="usrch">
//                 <input class="input-search" type="text" placeholder="Search by Brand">
//             </div>
//             <div class="tripple"></div>
//             <ul class="filtertop"></ul>
//         </div>
//     `;
//     const col = document.getElementById("col-2-3")
//     col.innerHTML = container;

//     const ul = document.getElementById("sizeFilter")
//     // const ul = document.querySelector(".filtertop")
//     sizes.forEach(s => {
//         const li = document.createElement("li")
//         li.className = "ntmlval";
//         li.innerHTML = `
//             <label class="checkBox">
//                 <input type="checkbox" value="${s.name}">
//                 <div class="checkind"></div>
//                 <div class="flrsze">${s.name}</div>
//                 <span class="pul-right">${s.count}</span>
//             </label>
//         `;
//         ul.appendChild(li)
//     })
// })

//  <---- price---->
document.getElementById("Price").addEventListener("click", function(){
    document.getElementById("col-2-3").innerHTML = `
        <div class="filopns">
            <div class="over-info">
                <div class="selected-price">Selected price range</div>
                <div class="price-range">₹0 - ₹48,000+</div>
                <div class="price-info">26999 products found</div>
            </div>
            <div class="graph-cntr">
                <div class="adjust-graph">
                    <div class="block1"></div><div class="block2" style="width: 43.3333px; height: 33.6px; display: inline-block; background-color: #f6f6f6"></div><div class="block3"></div>
                </div>
                <div class="sliderr">
                    <div class="track"></div>
                    <div class="train"></div>
                    <div class="strt"></div>
                    <div class="endrt"></div>
                </div>
            </div>
        </div>
    `;
    // setTimeout(() => {
    //     const slider = document.querySelector('.sliderr');
    //     const strt = document.querySelector('.strt')
    //     const endrt = document.querySelector('.endrt')
    //     const train = document.querySelector('.train')
    //     const priceRange = document.querySelector('.price-range')
    //     const minDistance = 20;

    //     requestAnimationFrame(() => {
    //         const sliderWidth = slider.offsetWidth;
    //         const handleWidth = endrt.offsetWidth;

    //         strt.style.left = '0px';
    //         endrt.style.left = (sliderWidth - handleWidth) + 'px';

    //         updateTrain();
    //         updatePrice();
    //     })
        
    //     let dragging = null

    //     function drag(e){
    //         if(!dragging) return;

    //         const sliderReact = slider.getBoundingClientRect();
    //         let x = e.clientX - sliderReact.left;

    //         x = Math.max(0, Math.min(x, slider.offsetWidth));
    //         if(dragging === strt){
    //             const endLeft = parseFloat(endrt.style.left || 0)
    //             if (x > endLeft - minDistance) x = endLeft - minDistance;
    //             // if(x > endLeft - 20) x = endLeft - 20;
    //             strt.style.left = x + 'px'
    //         }
    //         else if (dragging === endrt){
    //             const strtLeft = parseFloat(strt.style.left || 0)
    //             if(x < strtLeft + minDistance) x = strtLeft + minDistance
    //             // if (x < strtLeft + 20) x = strtLeft + 20;
    //             endrt.style.left = x + 'px'
    //         }
    //         updateTrain()
    //         updatePrice()
    //     }
    //     function updateTrain() {
    //         const start = parseFloat(strt.style.left || 0)
    //         const end = parseFloat(endrt.style.left || 0)
    //         train.style.left = start + 'px'
    //         train.style.width = (end - start) + 'px';
    //     }

    //     function updatePrice() {
    //         const maxPrice = 48000;
    //         const start = parseFloat(strt.style.left || 0);
    //         const end = parseFloat(endrt.style.left || 0)
    //         const range = slider.offsetWidth;

    //         const startPrice = Math.round((start / range) * maxPrice)
    //         const endPrice = Math.round((end / range) * maxPrice)

    //         priceRange.innerText = `₹${startPrice} - ₹${endPrice}+`;
    //     }

    //     function stopDrag(){
    //         dragging = null
    //         document.removeEventListener('mousemove', drag);
    //         document.removeEventListener('mouseup',stopDrag)
    //     }

    //     function startDrag(handle){
    //         dragging = handle;
    //         document.addEventListener('mousemove',drag);
    //         document.addEventListener('mouseup',stopDrag)
    //     }

    //     strt.addEventListener('mousedown', () => startDrag(strt));
    //     endrt.addEventListener('mousedown', () => startDrag(endrt))
    // },0)

    setTimeout(() => {
        const slider = document.querySelector('.sliderr')
        const strt =document.querySelector('.strt')
        const endrt = document.querySelector('.endrt')
        const train = document.querySelector('.train')
        const priceRange = document.querySelector('.price-range')
        const minDistance = 20;
        requestAnimationFrame(() => {
            const sliderWidth = slider.offsetWidth;
            const handleWidth = endrt.offsetWidth;

            strt.style.left = "0px"
            endrt.style.left = sliderWidth - handleWidth + "px"

            updateTrain()
            updatePrice()
        })
    

        let dragging = null

        function drag(e){
            if(!dragging) return;

            const sliderReact = slider.getBoundingClientRect()
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            let x = clientX - sliderReact.left;

            x = Math.max(0, Math.min(x, slider.offsetWidth))
            
            if(dragging === strt){
                const endLeft = parseFloat(endrt.style.left || 0)
                if(x > endLeft - minDistance) x = endLeft - minDistance;
                strt.style.left = x + "px"
            }
            else if(dragging === endrt) {
                const strtLeft = parseFloat(strt.style.left || 0);
                if(x < strtLeft + minDistance) x = strtLeft + minDistance;
                endrt.style.left = x + "px";
            }
            updateTrain()
            updatePrice()
        }
            function stopDrag() {
                dragging = null;
                document.removeEventListener("mousemove", drag)
                document.removeEventListener("mouseup", stopDrag)
                document.removeEventListener("touchmove", drag)
                document.removeEventListener("touchend", stopDrag);
            }

            function startDrag(handle, e){
                dragging = handle
                e.preventDefault()
                document.addEventListener("mousemove", drag)
                document.addEventListener("mouseup", stopDrag)
                document.addEventListener("touchmove", drag)
                document.addEventListener("touchend", stopDrag)
            }

            strt.addEventListener("mousedown",(e) => startDrag(strt,e))
            endrt.addEventListener("mousedown", (e) => startDrag(endrt,e))
            strt.addEventListener("touchstart", (e) => startDrag(strt, e))
            endrt.addEventListener("touchstart", (e) => startDrag(endrt, e))

            function updateTrain() {
                const start = parseFloat(strt.style.left || 0)
                const end = parseFloat(endrt.style.left || 0)
                train.style.left = start + "px";
                train.style.width = end - start + "px"
            }

            function updatePrice() {
                const maxPrice = 48000;
                const start = parseFloat(strt.style.left || 0)
                const end = parseFloat(endrt.style.left || 0)
                const range = slider.offsetWidth;

                const startPrice = Math.round((start / range) * maxPrice);
                const endPrice = Math.round((end / range) * maxPrice)

                priceRange.innerText = `₹${startPrice} - ₹${endPrice}+`;
            }
        

    },0)
})

//  <--- Brand ---->
document.getElementById("Brand").addEventListener("click",function(){
    document.getElementById("col-2-3").innerHTML = `
        <div class="ripp-cnt">
            <div class="clntsearch">
                <img src="icon/svgexport-7.svg" height="14" width="14" class="usrch">
                <input class="input-search" type="text" placeholder="Search by Brand">
            </div>
            <div class="tripple"></div>
            <ul class="filterop">
                <div>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">13-star</div>
                            <span class="pul-right">61</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">15 buttons</div>
                            <span class="pul-right">21</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">1st step</div>
                            <span class="pul-right">8</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">20dresses</div>
                            <span class="pul-right">564</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">250 designs</div>
                            <span class="pul-right">182</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">27 drapes</div>
                            <span class="pul-right">14</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">28 moons</div>
                            <span class="pul-right">23</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="30looks">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">30 looks</div>
                            <span class="pul-right">6</span>
                        <label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">3pin</div>
                            <span class="pul-right">18</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">4wrd by dressberry</div>
                            <span class="pul-right">56</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">4you dresses</div>
                            <span class="pul-right">13</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">5.10.15</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                     <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">612 ivy league</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">612 league</div>
                            <span class="pul-right">8</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">612league</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="4you">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">69 fashion street</div>
                            <span class="pul-right">4</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="5.10.15">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">6th avenue streetwear</div>
                            <div class="pul-right">4</div>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="7ounce">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">6th aveue streetwear</div>
                            <div class="pul-right">4</div>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="8seconds">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">8seconds</div>
                            <span class="pul-right">3</span>
                        </label>
                    </li>
                </div>
            </ul>
            
        </div>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.flrsze')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})
})
// <--- color --->
document.getElementById("Color").addEventListener("click", function() {
    document.getElementById("col-2-3").innerHTML = `
        <div class="ripp-cnt">
            <div class="clntsearch">
                <img src="icon/svgexport-7.svg" height="14" width="14" class="usrch">
                <input class="input-search" type="text" placeholder="Search by Color">
            </div>
            <div class="tripple"></div>
            <ul class="filterop">
            <div>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="green"></span>
                                <span class="Ac">Assorted</span>
                            </div>
                            <span class="pul-right">41</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Beige"></span>
                                <span class="Ac">Beige</span>
                            </div>
                            <span class="pul-right">6396</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Black"></span>
                                <span class="Ac">Black</span>
                            </div>
                            <span class="pul-right">40598</span>
                        </label>
                </li>
                 <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Blue"></span>
                                <span class="Ac">Blue</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Bronze"></span>
                                <span class="Ac">Bronze</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Brown"></span>
                                <span class="Ac">Brown</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Burgundy"></span>
                                <span class="Ac">Burgundy</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Camel"></span>
                                <span class="Ac">Camel brown</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Champ"></span>
                                <span class="Ac">Champagne</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Charcol"></span>
                                <span class="Ac">Charcoal</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Coffee"></span>
                                <span class="Ac">Coffee brown</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="inn">
                                <span class="Coral"></span>
                                <span class="Ac">Coral</span>
                            </div>
                            <span class="pul-right">32450</span>
                        </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Cream">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="Cream"></span>
                            <span class="Ac">Cream</span>
                        </div>
                        <span class="pul-right">2628</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Fluroscent green">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="Fluro"></span>
                            <span class="Ac">Fluorescent green</span>
                        </div>
                        <span class="pul-right">137</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Fluroscent green">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="Gold"></span>
                            <span class="Ac">Gold</span>
                        </div>
                        <span class="pul-right">898</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Green">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="Greenn"></span>
                            <span class="Ac">Green</span>
                        </div>
                        <span class="pul-right">21106</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Grey melange">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="GreyM"></span>
                            <span class="Ac">Grey melange</span>
                        </div>
                        <span class="pul-right">115</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                        <input type="checkbox" value="Grey melange">
                        <div class="checkind"> </div>
                        <div class="inn">
                            <span class="Grey"></span>
                            <span class="Ac">Grey</span>
                        </div>
                        <span class="pul-right">115</span>
                    </label>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Khaki"></span>
                        <span class="Ac">Khaki</span>
                    </div>
                    <span class="pul-right">5700</span>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Lavender"></span>
                        <span class="Ac">Lavender</span>
                    </div>
                    <span class="pul-right">2466</span>
                <li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Lime"></span>
                        <span class="Ac">Lime green</span>
                    </div>
                    <span class="pul-right">804</span>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Magenta"></span>
                        <span class="Ac">Magenta</span>
                    </div>
                    <span class="pul-right">1307</span>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Maroon"></span>
                        <span class="Ac">Maroon</span>
                    </div>
                    <span class="pul-right">7588</span>
                </li>
                <li class="ntmlval">
                    <label class="checkBox">
                    <input type="checkbox" value="Grey">
                    <div class="checkind"> </div>
                    <div class="inn">
                        <span class="Mauve bb" id="bb"></span>
                        <span class="Ac">Mauve<span>
                    </div>
                    <span class="pul-right">779</span>
                </li>
            </div>
        </div>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.inn')
        // const textSpan = document.getElementById('bb');
        
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})
})
//  <--Discount Range -->
document.getElementById("Discount").addEventListener('click', function() {
    document.getElementById("col-2-3").innerHTML = `
        <ul class="filterop">
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="10">
                    <div class="checkind"> </div>
                    <span class="bb">10% and higher<span>
                    <span class="pul-right">224325</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="20">
                    <div class="checkind"> </div>
                    <span class="bb">20% and higher<span>
                    <span class="pul-right">224325</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="30">
                    <div class="checkind"> </div>
                    <span class="bb">30% and higher<span>
                    <span class="pul-right">224325</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="40">
                    <div class="checkind"></div>
                    <span class="bb">40% and higher</span>
                    <span class="pul-right">198673</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="50">
                    <div class="checkind"></div>
                    <span class="bb">50% and higher</span>
                    <span class="pul-right">178860</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="60">
                    <div class="checkind"> </div>
                    <span class="bb">60% and higher</span>
                    <span class="pul-right">124100</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="70">
                    <div class="checkind"> </div>
                    <span clas="bb">70% and higher </span>
                    <span class="pul-right">70912</span>
                </label>
            </li>
            <li class="ntmlval">
                <label class="checkBox">
                    <input type="checkbox" value="80">
                    <div class="checkind"> </div>
                    <span class="bb">80% and higher</span>
                    <span class="pul-right">15428</span>
                </label>
            </li>
            <li class="ntmlval" id="women">
                <label class="checkBox">
                    <input type="checkbox" value="90">
                    <div class="checkind"> </div>
                    <span class="bb">90% and higher</span>
                    <span class="pul-right">511</span>
                </label>
            </li>
        </ul>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.bb')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})
})

//  <-- close popup--->

document.getElementById("Close").addEventListener("click", function() {
    const ischecked = document.querySelector(".chhhh") !== null;

    if (ischecked) {
    document.getElementById("bottomm").innerHTML= `
        <div class="pop-lay">
            <div class="over-lay">
                <div class="pop-contr">
                    <div class="pop-heading">
                        Do you want to discard your changes? 
                    </div>
                    <div class="pop-discript">
                        You modified some filters. what would you like to do with these changes?
                    </div>
                    <div class="apply-chg">
                        Apply Changes
                    </div>
                    <div class="Disc-chg" id="Disc-chg">
                    Discard Changes
                    </div>
                </div>
            </div>
        </div>
    `;

        document.getElementById("Disc-chg").addEventListener("click", function(){
        window.location.href="http://127.0.0.1:5500/index.html"
        })
    }
    else{
        window.location.href = "http://127.0.0.1:5500/index.html"
    }
   
})

function cheched(){
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.bb')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
    })
})
}




document.getElementById("Apply-btn").addEventListener("click", function() {
    window.location.href = "http://127.0.0.1:5500/index.html"
})
//      


//  <--- country of origin
document.getElementById("Country").addEventListener("click", function() {
    document.getElementById("col-2-3").innerHTML = `
        <div class="ripple-cntr">
            <div class="clntsearch">
                <img src="icon/svgexport-7.svg" height="14" width="14" class="usrch">
                <input class="input-search" type="text" placeholder="Search by Country of Origin">
            </div>
            <div class="tripple"></div>
            <ul class="filterop">
            <div>
                 <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">All countries</div>
                            <span class="pul-right">2207251</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="3Xs">
                            <div class="checkind">
                            
                            </div>
                            <div class="flrsze">Bangladesh</div>
                            <span class="pul-right">12</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="belgium">
                            <div class="checkind">
                            </div>
                            <div class="flrsze">Belgium</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Bulgaria">
                            <div class="checkind">
                            </div>
                            <div class="flrsze">Bulgaria</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Combodia">
                            <div class="checkind"></div>

                            <div class="flrsze">Cambodia</div>
                            <span class="pul-right">13</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="China">
                            <div class="checkind"></div>

                            <div class="flrsze">China</div>
                            <span class="pul-right">776</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Hong kong">
                            <div class="checkind"></div>

                            <div class="flrsze">Hong kong</div>
                            <span class="pul-right">7</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="India">
                            <div class="checkind"></div>

                            <div class="flrsze">Italy</div>
                            <span class="pul-right">208327</span>
                        <label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Italy">
                            <div class="checkind"></div>

                            <div class="flrsze">Morocco</div>
                            <span class="pul-right">16</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Myanmar">
                            <div class="checkind"></div>

                            <div class="flrsze">Myanmar</div>
                            <span class="pul-right">2</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Singapore">
                            <div class="checkind"></div>

                            <div class="flrsze">Singapore</div>
                            <span class="pul-right">1</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="Sri lanka">
                            <div class="checkind"></div>

                            <div class="flrsze">Sri lanka</div>
                            <span class="pul-right">2</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="turkey">
                            <div class="checkind"></div>

                            <div class="flrsze">Turkey</div>
                            <span class="pul-right">146</span>
                        <label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="uka">
                            <div class="checkind"></div>

                            <div class="flrsze">United kingdom of great britain and northern ireland</div>
                            <span class="pul-right">6</span>
                        </label>
                    </li>
                    <li class="ntmlval">
                        <label class="checkBox">
                            <input type="checkbox" value="vietnam">
                            <div class="checkind"></div>

                            <div class="flrsze">Vietnam</div>
                            <span class="pul-right">18</span>
                        </label>
                    </li>
            </div>
        </div>
    `;
    document.querySelectorAll('.ntmlval').forEach(function(merge){
    merge.addEventListener('click',function(e){
        e.preventDefault()
        const checkindDiv = this.querySelector('.checkind');
        if(checkindDiv){
            checkindDiv.classList.toggle('active');
        }

        const textSpan = this.querySelector('.flrsze')
        if(textSpan){
            textSpan.classList.toggle('chhhh')
        }
     })
    })
})


// <------Bundles------>
document.getElementById("Bundles").addEventListener("click", function(){
    document.getElementById("col-2-3").innerHTML = `
        <ul class="filterop">
            <li class="ntmlval">
                <label class="checkBox">
                    <input  type="checkbox" value="10">

                    <div class="checkind"></div>
                    <span class="bb">Bundles</span>
                    <span class="pul-right">23</span>
                </label>
            </li>
            <li class="ntmlval" style="border-bottom: none;">
                <label class="checkBox">
                    <input type="checkbox" value="26">

                    <div class="checkind"></div>
                    <span class="bb">Single styles</span>
                    <span class="pul-right">269526</span>
                </label>
            </li>
        </ul>
    `
})

// <--- more filters ---->
document.getElementById("more-filter").addEventListener("click", function() {
    document.getElementById("col-2-3").innerHTML = `
        <p class="refine">Refine your search</p>
        <p class="descrp">Select any one category to view more filter(s).</p>
        <div class="slt-cat">SELECT CATEGORY</div>
    `
})

//  discard changes


