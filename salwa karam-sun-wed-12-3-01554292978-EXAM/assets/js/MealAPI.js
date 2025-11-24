
let baseURL = 'https://www.themealdb.com/api/json/v1/1';


const getMealDetails = async (mealID) => {
    try {
        let response = await fetch(`${baseURL}/lookup.php?i=${mealID}`);
        let data = await response.json();
        return data.meals[0];
    } catch (err) {
        console.log("error getMealDetails: ==>", err);
    }
}


const getMealByName = async (mealName) => {
    try {
        let response = await fetch(`${baseURL}/search.php?s=${mealName}`);
        let data = await response.json();
        return data.meals;
    } catch (err) {
        console.log("error getListCategories: ==>", err);
    }
}


const getMealByFLetter = async (fLetter) => {
    try {
        let response = await fetch(`${baseURL}/search.php?f=${fLetter}`);
        let data = await response.json();
        console.log(data.meals);
        return data.meals;
    } catch (err) {
        console.log("error getMealByFLetter: ==>", err);
    }
}


const getListCategories = async () => {
    try {
        let response = await fetch(`${baseURL}/categories.php`);
        let data = await response.json();
        return data.categories;
    } catch (err) {
        console.log("error getListCategories: ==>", err);
    }
}

const getCategoryMeals = async (category) => {
    try {
        let response = await fetch(`${baseURL}/filter.php?c=${category}`);
        let data = await response.json();
        return data.meals.slice(0, 20);
    } catch (err) {
        console.log("error getCategoryMeals: ==>", err);
    }
}


const getListArea = async () => {
    try {
        let response = await fetch(`${baseURL}/list.php?a=list`);
        let data = await response.json();
        return data.meals;
    } catch (err) {
        console.log("error getListArea: ==>", err);
    }
}

const getAreaMeals = async (area) => {
    try {
        let response = await fetch(`${baseURL}/filter.php?a=${area}`);
        return data.meals.slice(0, 20);
    } catch (err) {
        console.log("error getAreMeals: ==>", err);
    }
}


const getIngredients = async () => {
    try {
        let response = await fetch(`${baseURL}/list.php?i=list`);
        let data = await response.json();
        return data.meals.slice(0, 20);
    } catch (err) {
        console.log("error getIngredients: ==>", err);
    }
}

const getIngredientsMeals = async (ingredients) => {
    try {
        let response = await fetch(`${baseURL}/filter.php?i=${ingredients}`);
        let data = await response.json();
        return data.meals.slice(0, 20);
    } catch (err) {
        console.log("error getIngredientsMeals: ==>", err);
    }
}

export { getMealDetails, getMealByName, getMealByFLetter, getListCategories, getCategoryMeals, getListArea, getAreaMeals, getIngredients, getIngredientsMeals };



