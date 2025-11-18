var btn = document.querySelector('button')
var main = document.querySelector('main')
var arr = ['hey! I am Prerna','I am a developer','I have taken Cohort2.0', 'Sheriyans Coding School','Sheryians is the best.','I love wed dev', 'Keep practining....']

btn.addEventListener('click',function(){
    
    var h1 = document.createElement('h1')
    var x = Math.random()*80
    var y = Math.random()*80
    var rot = Math.random()*360
    var scl = Math.random()*3
    var c1 = Math.floor(Math.random()*256)
    var c2 = Math.floor(Math.random()*256)
    var c3 = Math.floor(Math.random()*256)
    var a = Math.floor(Math.random()*arr.length)
   

    h1.innerHTML = arr[a] 
    h1.style.color = "white"
    h1.style.position = 'absolute'
    h1.style.left = x+'%'
    h1.style.top = y+'%'
    h1.style.rotate = rot+'deg'
    h1.style.scale = scl
    h1.style.color = `rgb(${c1},${c2},${c3})`

    main.appendChild(h1)
})
