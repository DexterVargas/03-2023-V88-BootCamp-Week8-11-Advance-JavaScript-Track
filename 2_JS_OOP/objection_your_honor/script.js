class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

class Prosecutor extends Person{
    constructor(name, age){
        super(name, age);
    }
    prosecute(defendant, defendant_Case){
        defendant.case = defendant_Case.title;
        defendant.case_age_limit = defendant_Case.ageLimit;
        defendant.computeRealeaseDate = defendant_Case.computeRealeaseDate();
    }
}
class Defendant extends Person{
    constructor(name, age){
        super(name, age);
    }
}

class Case{
    constructor(title, years, months, days, minAge, maxAge){
        this.title = title;
        this.years = years;
        this.months = months;
        this.days = days;
        this.minAge = minAge;
        this.maxAge = maxAge;
        this.imprisonmentTerm = '10 years after. Eligible by Parol review';
        this.ageLimit = this.minAge;
    }
    computeRealeaseDate(){
        const days_release = new Date();
        const release_date = days_release.setFullYear(days_release.getFullYear()+this.years, days_release.getMonth()+this.months, days_release.getDate()+this.days)
        return  new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'long', timeZone: 'Asia/Manila' }).format(release_date);
        
    }
}
const TrialCourt = {
    
    initiateTrial(defendant, prosecutor){
        let verdict_defendant;
        if (this.getVerdict(defendant) =="GUILTY") {
           verdict_defendant =`${this.getVerdict(defendant)}
                    Release date: ${defendant.computeRealeaseDate}`; 
        }else{
            verdict_defendant =`${this.getVerdict(defendant)}`;
        }
        console.log(`
                    Name: ${defendant.name}
                    Age: ${defendant.age} years old
                    Case Title: ${defendant.case}
                    Filed by: ${prosecutor.name}
                    Verdict:`+verdict_defendant);
    },
    getVerdict(defendant){
        if (defendant.age>defendant.case_age_limit) {
            return "GUILTY";
        }
        return "NOT GUILTY";
    }
}