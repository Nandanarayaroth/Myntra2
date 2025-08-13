

// const add_icon = document.getElementById("add-icon")
// function install() {
//     // alert("Myntra")
//     let install = prompt("myntra")
// }

// document.getElementById("icon-add").addEventListener('click',function() {
//     const overlay = document.createElement('div')
//     const modal = document.createElement('div')
//     const title = document.createElement('h2')
//     title.innerText = 'Install app';
//     title.style.margin = '0 0 10px';
//     modal.appendChild(title)
    
//     const desc = document.createElement('p')
//     desc.innerHTML = '<strong>Myntra</strong><br>myntra.com';
//     desc.style.color = '#ccc';
//     desc.style.fontSize = '14px';
//     modal.appendChild(desc)

//     const btnContainer = document.createElement('div')
//     btnContainer.style.textAlign = 'right';
//     btnContainer.style.marginTop = '20px';

//     const cancelBtn = document.createElement('button');
//     cancelBtn.innerText = 'cancel';

//     cancelBtn.onclick = () => document.body.removeChild(overlay);

//     const installBtn = document.createElement('button')
//     installBtn.innerText = 'Install'
// })






// 
// document.getElementById("add-icon").addEventListener('click',function() {
//     const overlay = document.createElement('div')
//     overlay.classList.add('overlay');

//     const modal = document.createElement('div')
//     modal.classList.add('modal');

//     const title = document.createElement('h2')
//     title.innerText = 'Install app';
//     title.style.margin = '0 0 10px';
//     modal.appendChild(title)
    
//     const desc = document.createElement('p')
//     desc.innerHTML = '<strong>Myntra</strong><br>myntra.com';
//     desc.style.color = '#ccc';
//     desc.style.fontSize = '14px';
//     modal.appendChild(desc)

//     const btnContainer = document.createElement('div')
//     btnContainer.style.textAlign = 'right';
//     btnContainer.style.marginTop = '20px';

//     const cancelBtn = document.createElement('button');
//     cancelBtn.innerText = 'cancel';
//     cancelBtn.classList.add('cancel')
//     cancelBtn.onclick = () => document.body.removeChild(overlay);

//     const installBtn = document.createElement('button')
//     installBtn.innerText = 'Install';
//     installBtn.classList.add('install');
//     installBtn.onclick = () => {
//         alert('App Install')
//         document.body.removeChild(overlay)
//     }
//     btnContainer.appendChild(cancelBtn);
//     btnContainer.appendChild(installBtn);
//     modal.appendChild(btnContainer)

//     overlay.appendChild(modal);
//     document.body.appendChild(overlay)
// })

//  <------addicon------------>
document.getElementById("icon-add").addEventListener("click",function() {

    const overlay = document.createElement('div')
    overlay.classList.add('overlay');

    const modal = document.createElement('div');
    modal.classList.add('modal');

    modal.innerHTML = 
       ` 
       <div class="popup">
       <div class="bg">
        <div class="a2text">
            <p class="a2heading">Use Myntra from Homescreen</p>
            <p class="a2content">
            <img src="https://constant.myntassets.com/pwa/assets/img/9aa9e922-68c5-4da7-aa34-4985dbf8a7c21550128447828-zap-2x.png" width="18" height="18">It's Super Fast</p>
            <p class="a2content">
            <img src="https://constant.myntassets.com/pwa/assets/img/e753c3fb-f38e-4a8e-a8cd-e2f5c6232d891550134928036-group-18-2x.png" width="14" height="19">Easy To Access</p>
             <p class="a2content">
            <img src="https://constant.myntassets.com/pwa/assets/img/7e394a90-3fa3-4ad8-b35a-4c202673ddce1550135018275-hard-drive-2x.png" width="17" height="13">Saves Space</p>
            <p class="a2instruction">How to access Myntra from homescreen?</p>
            <p class="a2-content">1.Find the Myntra Web app on your homescreen.</p>
            <p class="a2-content">2.Tap on Myntra icon.</p>
            <div class="ripple">
                <button class="btn-primary">OKAY, GOT IT</button>
            </div>
        </div>
        </div>
       </div>
       `;

       overlay.appendChild(modal)
       document.body.appendChild(overlay)

       modal.querySelector(".btn-primary").addEventListener("click", () => {
            document.body.removeChild(overlay);
            document.getElementById("add-icon").removeEventListener("click", openModel)
       })
       document.getElementById("add-icon").addEventListener("click",openModel)

    //    modal.querySelector("#closeModal").addEventListener("click", () => {
    //     document.body.removeChild(overlay);
    //    })
})

//     <-------search ----------->
document.getElementById("icon-search").addEventListener("click", () => {
    window.location.href = "http://127.0.0.1:5500/searchpg.html"
})

// <---- add to fav ------>
document.getElementById("icon-fav").addEventListener("click", function(e){
    e.stopPropagation();

    const existingOverlay2 = document.querySelector('oovr')
    if(existingOverlay2) existingOverlay2.remove();

    const popLog = `
        <div class="oovr">
            <div class="prime-over">
                <div class="prime-lay">
                    <div class="trplecntr">
                        <img src="icon/clss.svg" class="close-icon">
                        <div class="ripple"></div>
                    </div>
                    <div class="lazz">
                        <picture class="logg-pic">
                            <img class="flat-pic" src="https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_400,c_limit,fl_progressive/assets/images/2025/7/30/8869ed3a-294f-4fc4-98a9-ec84fef4296a1753860058948-720x240--1-.png" >
                        </picture>
                    </div>
                    <div class="log-pop">
                        <div class="log-ttl">
                            <span>Login</sapn>
                            or
                            <span>Signup</span>
                        </div>
                        <div class="mobl">
                            <div class="number-cntr">
                                <input type="tel" class="number-text" maxlength="10">
                                <span class="plhldr-no">91
                                    <span class="divd">|</span>
                                    <span class="plhldr">Mobile Number
                                        <span class="str-imp">*</span>
                                    </span>
                                </span>
                            </div>
                            <div class="cnent">
                                <input type="checkbox" class="cncntcheck">
                                <div class="agree-ctr">
                                    By continuing, I agree to tha
                                    <a class="terms" href ="/termsofuse">Terms of Use </a> & <a class="terms" href="/privacypolicy">Privacy Policy</a>
                                    and I am above 18 years old
                                </div>
                            </div>
                            <div class="contiu-btn">
                                CONTINUE
                            </div>
                        </div>
                        <div class="get-help">
                            Have trouble logging in?
                            <span>Get help</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend",popLog)
})



// <----check cart----->
document.getElementById("icon-cart").addEventListener("click", () => {
    window.location.href = "http://127.0.0.1:5500/shopping.html"
})


// <-----sort---------->
document.getElementById("colum1").addEventListener('click', function(e){
    e.stopPropagation();

    const existingOverlay = document.querySelector('.oovr');
    if (existingOverlay) existingOverlay.remove();
    // document.getElementById("grid-sticky").innerHTML =`
    const popupHtml = `
    <div class="oovr">
        <div class="prime-over">
            <div class="prime-lay">
                <ul class="sort-list">
                <li class="sortby">
                    SORT BY
                </li>
                <span>
                    <li class="lines">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" src="icon/fir.svg">
                                <span class="popularty-txt">Popularity</span>
                            </button>
                            <div class="ripple"></div>
                        </div>
                    </li>
                    <li class="lines">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" src="icon/fivestr.svg">
                                <span class="popularty-txt">Latest</span>
                            </button>
                        </div>
                    </li>
                    <li class="lines">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" height="24px" width="24px" src="https://constant.myntassets.com/pwa/assets/img/ed2090c9-27f0-4eb0-ad1b-7bb58b955d4e1571633941585-offers-2x.png">
                                <span class="popularty-txt">Discount</span>
                            </button>
                        </div>
                    </li>
                    <li class="lines">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" height="24px" width="24px" src="icon/low.svg">
                                <span class="popularty-txt">Price:High to Low</span>
                            </button>
                        </div>
                    </li>
                    <li class="lines">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" height="24px" width="24px" src="icon/high.svg">
                                <span class="popularty-txt">Price:Low to High</span>
                            </button>
                        </div>
                    </li>
                    <li class="line">
                        <div class="ripple-container">
                            <button class="bass">
                                <img class="popularity" height="24px" width="24px" src="icon/svgexport-17.svg">
                                <span class="popularty-txt">Customer Rating</span>
                            </button>
                            <div class="ripple"></div>
                            <div class="ssm"></div>
                        </div>
                    </li>
                </span>
                </ul>
            </div>
        </div>
    </div>
     `;
     document.body.insertAdjacentHTML('beforeend', popupHtml)
    
    // disaper mode
    // const overllay = document.querySelector('.oovr');

    // overllay.addEventListener("click", function(e){
    //     if(e.target === overllay){
    //         overllay.remove();
    //         console.log("inside of the function")
    //     }
    // })
})
document.addEventListener("click", function(e){
    if(e.target.classList.contains("oovr")){
        e.target.remove();
    }
})

// <------------filter----------->
document.getElementById("fltr").addEventListener('click', () => {
    window.location.href = "http://127.0.0.1:5500/filter.html"
})

// <-------------get myntra app----------->
document.getElementById("app-install").addEventListener('click', function(){
    window.location.href ="https://myntra.onelink.me/eWcy/b3npxaby"
})

//<---------------otherfilters--------------->
document.getElementById("other").addEventListener("click", function(){
    window.location.href="http://127.0.0.1:5500/filter.html"
})

// <---------------morefilter----------------->
document.getElementById("more-filter").addEventListener("click", function(){
    window.location.href="http://127.0.0.1:5500/filter.html"
})

// <----------------filterbygender----------------->
document.getElementById("boys").addEventListener("click", function(){
    window.location.href = "http://127.0.0.1:5500/boys.html"
})
// <------------------filterbygirl---------------------->
document.getElementById("girls").addEventListener("click",function(){
    window.location.href = "http://127.0.0.1:5500/girls.html"
})
// <-------------------filterwomen------------------------>
document.getElementById("orggg").addEventListener("click", function(){
    window.location.href = "http://127.0.0.1:5500/index.html"
})