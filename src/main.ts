import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

async function prepareApp() {
	const { worker } = await import('./mocks/browser');
	return worker.start({
		onUnhandledRequest: 'bypass', // Não avisa sobre requisições que não são mocks
	});
}

prepareApp().then(() => {
bootstrapApplication(App, appConfig)
	.catch((err) => console.error(err));
});
