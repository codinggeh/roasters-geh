import { browser } from '$app/environment';
import { addMessages, init, getLocaleFromNavigator } from 'svelte-i18n';
import en from '$lib/translations/en.json';
import id from '$lib/translations/id.json';

addMessages('en', en);
addMessages('id', id);

init({
	fallbackLocale: 'en',
	initialLocale: browser ? getLocaleFromNavigator() : 'en'
});

