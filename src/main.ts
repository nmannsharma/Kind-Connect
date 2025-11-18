import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appRouting } from './app/app.routes'; // ✅ correct import

bootstrapApplication(App, {
  providers: [appRouting] // ✅ include routing
});
