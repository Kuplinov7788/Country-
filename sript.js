

let submit = document.querySelector('.btn').addEventListener('click', () => {
    let getName = async () => {
        let input = document.querySelector('#nameInput')
        let valueinput = input.value

        try {
            let getFetch = await fetch(`https://api.nationalize.io/?name=${valueinput}`)
            let result = await getFetch.json()
            let arr = result.country
            let ul = document.querySelector('.list')
            ul.innerHTML = ``
            arr.forEach(e => {
                let li = document.createElement('li')
                li.classList = 'text'
                li.innerHTML = `
                <li class="title">${e.country_id}</li>
                <li class="title">${Math.ceil(e.probability * 100)} %</li>
                `
                ul.append(li)
                console.log(result);


            });


        } catch (e) {
            console.error(e);

        } finally {
            console.log('malumotlar keldi');

        }
    }
    getName()
})

