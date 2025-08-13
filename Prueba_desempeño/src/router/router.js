import { settingsAdmin } from "../js/admin";
import { settingLogin } from "../js/login";
import { adminViews } from "../views/adminviews";
import { renderHome } from "../views/home";
import { login } from "../views/login";
import { notFound } from "../views/notFound";
import { register } from "../views/register";


const routes = {
  "/": {
    showView: renderHome(),
    afterRender: null,
    private: false,
  },
  "/home": {
    showView: renderHome(),
    afterRender: null,
    private: false,
  },
  "/login": {
    showView: login(),
    afterRender: settingLogin(),
    private: false,
  },
  "/register": {
    showView: register(),
    afterRender: null,
    private: false,
  },
"/customerviews": {
    showView: null,
    afterRender: null,
    private: false,
  },
  "/adminviews": {
    showView: adminViews(),
    afterRender: settingsAdmin(),
    private: false,
  },
  "/notFound": {
    showView: notFound(),
    afterRender: "",
    private: false,
  },
};

export function router() {
  //With the path variable you get the url.
  const path = window.location.pathname || "/";
  //With this variable we obtain the app that is in the index
  const app = document.getElementById('app');
  //This shows the current path to render the corresponding view.
  const currentRoute = routes[path];
  
if (currentRoute) {
  app.innerHTML = currentRoute.showView;
  if (typeof currentRoute.after === "function") {
    currentRoute.afterRender();
  }
}else
  app.innerHTML = notFound();

}

