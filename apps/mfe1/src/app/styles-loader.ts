import { Component, ViewEncapsulation } from "@angular/core";

@Component({
  selector: 'app-styles-loader',
  template: ``,
  encapsulation: ViewEncapsulation.None,
  styles: [`
    /**
     * For simplicity reasons in this demo
     * an absolute URL pointing to the MFEs localhost
     * and port is used. This component runs in the
     * origin of the shell. The best production setup
     * is typically to use a backend reverse proxy
     * with the MFE running in a subfolder of the shell.
     * This way, one can load from './mfe1/styles.css'.
     */
    @import url('http://localhost:4201/styles.css');
  `]
})
export class StylesLoader {
}