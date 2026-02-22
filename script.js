let cities =[];
let person =[];
let specializations =[];

Promise.all(
    [
        fetch('cities.json'),
        fetch('person.json'),
        fetch('specializations.json'),
    ]
).then(async ([citiesResponse, personResponse, specializationsResponse]) => {
    const citiesJson = await citiesResponse.json();
    const personJson = await personResponse.json();
    const specializationsJson = await specializationsResponse.json();
    return [citiesJson, personJson, specializationsJson]
})
.then (response => {
    cities = response[0];
    person = response[1];
    specializations = response[2];

    // findDesigner()
    //
    // findDevReact()
    //
    // findAdult()
    //
    // findMoskowBackend()

    // findFigmaDesigner()

    dreamTeam()
})


// 2
function getInfo() {
    let city = this.personal.locationId;
    if (city === 1) {
        city = "Москва";
    } else if (city === 2) {
        city = "Санкт-Петербург";
    } else if (city === 3) {
        city = "Киев";
    } else if (city === 4) {
        city = "Минск";
    }
    console.log(`${this.personal.firstName} ${this.personal.lastName},`, city) ;
}

//3
function findDesigner() {
    let specialization = specializations.find(item => item.name.toLowerCase() === "designer")
    if (specialization) {
        let result = person.filter(item => {
            return item.personal.specializationId === specialization.id
        })
        result.forEach(item => {
            getInfo.call(item)
        })
    }
}

//4
function findDevReact() {
     person.forEach(pers => {
        let devReact = pers.skills.find(skill =>
            skill.name.toLowerCase() === "react"
        )
         if (devReact) {
             getInfo.call(pers)
         }

    })
}

//5
function findAdult() {

    let birthday = [];
    person.forEach(persona => {
        birthday.push(persona.personal.birthday)
    })

    let result = birthday.every(date => isAdult(date))
    if (result) {
        console.log('Все пользователи старше 18 лет')
    } else {
        console.log('Не все пользователи старше 18 лет')
    }
}

function isAdult(birthDateString) {
    // 1. Разбираем строку "25.03.1997" на день, месяц и год
    const [day, month, year] = birthDateString.split('.').map(Number);

    // 2. Создаем дату рождения (важно: месяцы в JS начинаются с 0, поэтому month - 1)
    const birthDate = new Date(year, month - 1, day);

    // 3. Получаем текущую дату
    const today = new Date();

    // 4. Вычисляем дату 18-летия
    const adultDate = new Date(year + 18, month - 1, day);

    // 5. Сравниваем: если сегодня больше или равно дате 18-летия, то совершеннолетний
    return today >= adultDate;
}

//6
function findMoskowBackend() {
    let specializationId = specializations.find(specialization => specialization.name.toLowerCase() === "backend").id
    let cityId = cities.find(city => city.name.toLowerCase() === "москва").id
    person.filter(rightPerson =>
        rightPerson.personal.specializationId === specializationId &&
        rightPerson.personal.locationId === cityId
    ).filter(dev =>
        dev.request.find(
            type => type.name.toLowerCase() === "тип занятости").value.toLowerCase() === 'полная'
    ).sort((dev1, dev2) =>
        dev1.request.find(
        salary => salary.name.toLowerCase() === "зарплата").value -
        dev2.request.find(
        salary => salary.name.toLowerCase() === "зарплата").value
    ).forEach(item => {
        getInfo.call(item)
    })

}

// 7
function findFigmaDesigner() {
    let designerId = specializations.find(specialization => specialization.name.toLowerCase() === "designer").id
   person.filter(rightPerson =>
        rightPerson.personal.specializationId === designerId
    ).filter(designer =>
       designer.skills.find(
               skill => skill.name.toLowerCase() === "figma").level >= 6
   ).filter(designer =>
       designer.skills.find(
           skill => skill.name.toLowerCase() === "photoshop").level >= 6
   ).forEach(item => {
       getInfo.call(item)
   })

}

// 8
function dreamTeam() {
    let designerId = specializations.find(specialization => specialization.name.toLowerCase() === "designer").id;
    let frontendId = specializations.find(specialization => specialization.name.toLowerCase() === "frontend").id;
    let backendId = specializations.find(specialization => specialization.name.toLowerCase() === "backend").id;

    let bestDesigner = person.filter(designer =>
        designer.personal.specializationId === designerId).sort((des1, des2) =>
        des2.skills.find(
            skill => skill.name.toLowerCase() === "figma").level -
        des1.skills.find(
            skill => skill.name.toLowerCase() === "figma").level
    )[0];

    let bestFrontendDeveloper = person.filter(frontendDeveloper =>
        frontendDeveloper.personal.specializationId === frontendId).filter(developerAngular => developerAngular.skills.find(
        skill => skill.name.toLowerCase() === "angular")).sort((dev1, dev2) =>
        dev2.skills.find(
            skill => skill.name.toLowerCase() === "angular").level -
        dev1.skills.find(
            skill => skill.name.toLowerCase() === "angular").level
    )[0];

    let bestBackendDeveloper = person.filter(backendDeveloper =>
        backendDeveloper.personal.specializationId === backendId).filter(developerGo => developerGo.skills.find(
        skill => skill.name.toLowerCase() === "go")).sort((dev1, dev2) =>
        dev2.skills.find(
            skill => skill.name.toLowerCase() === "go").level -
        dev1.skills.find(
            skill => skill.name.toLowerCase() === "go").level
    )[0];

    [bestDesigner, bestFrontendDeveloper, bestBackendDeveloper].forEach(item => {
        if(item) {
            getInfo.call(item)
        }
    })

}
