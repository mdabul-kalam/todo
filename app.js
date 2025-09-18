const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');

function addTask(){
    if(inputBox.value === ''){
        alert('You must write something');
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.prepend(li);
        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }
    inputBox.value = '';
    // Saving Data to localStorage
    saveData();
    
};



listContainer.addEventListener('click',function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        if(e.target.classList.contains('checked')){
            listContainer.append(e.target);
        }else{
            listContainer.prepend(e.target);
        };

        // Saving Data to localStorage
        saveData();
    }else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        // Saving Data to localStorage
        saveData();
    }
},false);

// Saving data to localstorage
function saveData(){
    localStorage.setItem('data',listContainer.innerHTML);
}

// getting data from localstorage
function getData(){
    listContainer.innerHTML = localStorage.getItem('data')
}

getData();
