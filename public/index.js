function trow(x,t)
{
    let tr = document.createElement('tr')
    let values = Object.values(x)
    let key = Object.keys(x)[0]
    for(let x of values)
    {
        let td = document.createElement('td')
        td.innerHTML = x
        tr.appendChild(td)
    }
    let td = document.createElement('td')
    td.id = 'delbutton'
    let button = document.createElement('button')
    button.addEventListener('click',async ()=>{
        try
        {
            let r = await axios.delete('/db',{
                'data' : {
                    'tableName' : t,
                    'name' : key,
                    'key' : values[0]
                }
            })
            document.querySelector('table').removeChild(tr)
        }
        catch(e)
        {
            console.log(e)
        }
    })
    button.innerHTML = 'Delete'
    td.appendChild(button)
    tr.appendChild(td)
    return tr
}

async function form(tableName,data)
{
    let form = document.createElement('form')
    for(let x=1;x<data.length-2;x++)
    {
        let label = document.createElement('label')
        label.innerHTML = data[x].Field
        let input = document.createElement('input')
        input.name = data[x].Field
        let br = document.createElement('br')
        form.appendChild(label)
        form.appendChild(input)
        form.appendChild(br)
    }
    form.addEventListener('submit',async (event)=>{
        try 
        {
            event.preventDefault();
            const formData = new FormData(form);
            let obj = {}
            formData.forEach((v,k)=>{obj[k] = v})
            const r = await axios.post(`/db/table?tableName=${tableName}`,obj)
            document.querySelector('#div2').removeChild(form)
            document.querySelector('body').style = 'background-color : white;'
            document.querySelector('table').appendChild(trow(r.data[r.data.length-1],tableName))
        }
        catch (e) 
        {
            console.log(e);
        }
    })
    document.querySelector('#div2').appendChild(form)
    document.querySelector('body').style = 'background-color : rgb(224, 224, 224);'
    let button = document.createElement('button')
    button.innerHTML = 'submit'
    button.type = 'submit'
    button.id = 'submit'
    form.appendChild(button)
    let del = document.createElement('button');
    del.innerHTML = 'cancel'
    del.id = 'cancel'
    del.addEventListener('click',()=>{
        document.querySelector('#div2').removeChild(form)
        document.querySelector('body').style = 'background-color : white;'
    })
    form.id = 'form2'
    form.appendChild(del)
}

function frow()
{
    const form = document.createElement('form')
    const label = document.createElement('label')
    label.innerHTML = 'Column Name : '
    const input = document.createElement('input')
    input.type = 'text'
    input.name = 'col'
    const label2 = document.createElement('label')
    label2.innerHTML = 'Type : '
    const option1 = document.createElement('option')
    option1.value = 'int'
    option1.innerHTML = 'int'
    const option2 = document.createElement('option')
    option2.value = 'varchar(255)'
    option2.innerHTML = 'varchar'
    const select = document.createElement('select')
    select.appendChild(option1)
    select.appendChild(option2)
    select.name = 'type'
    const button = document.createElement('button')
    button.innerHTML = 'x'
    button.addEventListener('click',()=>{
        document.querySelector('#div2').removeChild(form)
    })
    button.id = 'can'
    form.appendChild(label)
    form.appendChild(input)
    form.appendChild(label2)
    form.appendChild(select)
    form.appendChild(button)
    form.id = 'form1'
    document.querySelector('#div2').appendChild(form)
}

document.querySelector('#a1').addEventListener('click',(event)=>{
    document.querySelector('#div2').innerHTML = ''
    document.querySelector('#div3').innerHTML = ''
    const h1 = document.createElement('h1')
    h1.innerHTML = 'Select Columns to Create your Table'
    h1.style = 'margin-top:0px;'
    let h4 = document.createElement('h4')
    h4.innerHTML = 'Table Name : <input id="tableName" style="margin:10px;" type="text" name="tableName">'
    document.querySelector('#div2').appendChild(h1)
    document.querySelector('#div2').appendChild(h4)
    frow()
    const row = document.createElement('button')
    row.innerHTML = '+ Column'
    row.id = 'add'
    row.addEventListener('click',frow)
    const submitAll = document.createElement('button')
    submitAll.type = submitAll
    submitAll.innerHTML = 'Submit'
    submitAll.id = 'submit'
    submitAll.addEventListener('click',async (event)=>{
        event.preventDefault()
        try
        {
            let forms = document.querySelectorAll('form')
            let arr = []
            for(let x=0;x<forms.length;x++)
            {
                let formData = new FormData(forms[x])
                let obj = {}
                formData.forEach((v,k)=>{obj[k]=v})
                arr.push(obj)
                console.log(obj)
            }
            const tableName = document.querySelector('#tableName').value
            let r = await axios.post(`/db/create`,{
                tableName : tableName,
                data : arr
            })
            table({Tables_in_mydb : tableName})
            document.querySelector('#div2').innerHTML = '<h1>Table Created Sucessfully...</h1>'
            document.querySelector('#div3').innerHTML = ''
        }
        catch(e)
        {
            console.log(e)
        }
    })
    const cancel = document.createElement('button')
    cancel.innerHTML = 'cancel'
    cancel.id = 'cancel'
    cancel.addEventListener('click',()=>{
        document.querySelector('#div2').innerHTML = ''
        document.querySelector('#div3').innerHTML = ''
    })
    document.querySelector('#div3').appendChild(row)
    document.querySelector('#div3').appendChild(submitAll)
    document.querySelector('#div3').appendChild(cancel)
})
function table(x)
{
    let {Tables_in_mydb} = x
        let button = document.createElement('button')
            button.addEventListener('click',async ()=>{
                try
                {
                    document.querySelector('#div2').innerHTML = ''
                    let r = await axios.get(`/db/table?tableName=${Tables_in_mydb}`)
                    let [v,k] = r.data
                    let table = document.createElement('table')
                    let thead = document.createElement('thead')
                    for(let x of k)
                    {
                        let th = document.createElement('th')
                        th.innerHTML = x.Field
                        thead.appendChild(th)
                    }
                    let th = document.createElement('th')
                    th.id = 'delbutton'
                    thead.appendChild(th)
                    table.appendChild(thead)
                    v.length == 0 
                    ? document.querySelector('#div2').innerHTML = '<h1>No Records . Table is Empty ! </h1>' 
                    : 0
                    for(let x of v)
                    {
                        let tr = trow(x,Tables_in_mydb)
                        table.appendChild(tr)
                    }
                    document.querySelector('#div2').appendChild(table)
                    document.querySelector('#div3').innerHTML = ''
                    let record = document.createElement('button')
                    record.addEventListener('click',()=>{form(Tables_in_mydb,k)})
                    record.innerHTML = '+ Record'
                    record.id = 'a1'
                    let drop = document.createElement('button')
                    drop.addEventListener('click',async(event)=>{
                        try
                        {
                            await axios.delete('/db/table',{
                                data : {
                                    tableName : Tables_in_mydb
                                }
                            })
                            document.querySelector('#div1').removeChild(button)
                            document.querySelector('#div2').innerHTML = '<h1> Table Dropped Scucessfuly...</h1>'
                            document.querySelector('#div3').innerHTML = ''
                        }
                        catch(e)
                        {
                            console.log(e)
                        }
                    })
                    drop.innerHTML = '🗑️ Table'
                    drop.id = 'drop'
                    document.querySelector('#div3').appendChild(record)
                    document.querySelector('#div3').appendChild(drop)
                }
                catch(e)
                {
                    console.log(e)
                }
            })
            button.id = 'button'
            button.innerHTML = Tables_in_mydb
        document.querySelector('#div1').appendChild(button)   
}
window.addEventListener('load',async (event)=>{
    event.preventDefault()
    try
    {
        let r = await axios.get('/db/tables')
        for(let x of r.data)
        {
            table(x)
        }
    }
    catch(e)
    {
        console.log(e)
    }
})