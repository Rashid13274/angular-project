import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from './card/card.component';
import { BasicOfPaginationComponent } from './basic-of-pagination/basic-of-pagination.component';
import { PipePracticeComponent } from './pipe-practice/pipe-practice.component';
import { PasswordGeneratorComponent } from './password-generator/password-generator.component';
import { WsserviceService } from './wsservice.service';
import { FormComponent } from './crud-with-bootstrap/form/form.component';
import { TestComponent } from './test/test.component';
import { TypingChallengeComponent } from './typing-challenge/typing.component';
import { PhotoFetchingComponent } from './photo-fetching-app/photo-fetching.component';
import { ObservableComponent } from './observable/basic-observable.component';
import { FromEventObservableComponent } from './observable/from-event-observable/fromEventObservable.component';
import { RxjsOperatorBasicComponent } from './observable/rxjs-operator-basic/rxjs-operator-basic.component';
import { ofObservableComponent } from './observable/of-operator observable/of-observable.component';
import { SubscriptionComponent } from './observable/subscrption/subscription.component';
// import { TemplateComponent } from './test/test.component';
// import { TestComponent } from './test/pipe-component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    // CardComponent, 
    // BasicOfPaginationComponent, 
    // PipePracticeComponent,
    // PasswordGeneratorComponent,
    // FormComponent,
    // TemplateComponent
    // TestComponent,
    // TypingChallengeComponent,
    // PhotoFetchingComponent
    // ObservableComponent
    // FromEventObservableComponent
    // OfFromOperatorsComponent
    // RxjsOperatorBasicComponent,
    // ofObservableComponent
    SubscriptionComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

// ============================ test ======================================//

// export class AppComponent implements OnInit {
//   constructor(private readonly wsService: WsserviceService) { }
  // ngOnInit(): void { }
//   posts = [
//     {
//       title: 'Mountain',
//       username: 'nature',
//       imageUrl: 'assets/nature-1.jpeg',
//       content: 'A beautiful white mountain'
//     },
//   {
//     title: 'bike',
//     username: 'sports',
//     imageUrl: 'assets/nature-2.jpeg',
//     content: 'a travel ride , people do for simplicity in travel'
//   },
//   {
//     title: 'flower',
//     username: 'nature',
//     imageUrl: 'assets/nature-3.jpeg',
//     content: 'A beautiful white flower is garder name chameli'
//   },
// ]
// }

export  class AppComponent implements OnInit {

   posts = [
    {
      title: 'Mountain',
      username: 'nature',
      imageUrl: 'assets/nature-1.jpeg',
      content: 'A beautiful white mountain'
    },
  {
    title: 'bike',
    username: 'sports',
    imageUrl: 'assets/nature-2.jpeg',
    content: 'a travel ride , people do for simplicity in travel'
  },
  {
    title: 'flower',
    username: 'nature',
    imageUrl: 'assets/nature-3.jpeg',
    content: 'A beautiful white flower is garder name chameli'
  },
]
  constructor() { }
 
  ngOnInit(): void {   };

  

}


// ====================== ws search =================================================//
// export class AppComponent implements OnInit {
//   pages = [];
//   constructor(private readonly wsService: WsserviceService) { }
//   ngOnInit(): void { }

//   onTerm(term: string){
//   const result = this.wsService.search(term).subscribe((response:any) =>{
//     this.pages = response.query.search;
//   })
// }
// }

// ====================== ws search =================================================//



//  ======================== crud-no-bootstrap ===============================================//

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterOutlet } from '@angular/router';
// import { RouterModule } from '@angular/router';
// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [
//     CommonModule, 
//     RouterOutlet,
//     // RouterModule
        
//       ],
//   template: `
//     <header>
//       <h1>CRUD Application</h1>
//       <nav>
//         <a routerLink="/">Home</a>
//         <a routerLink="/create">Create New</a>
//       </nav>
//     </header>
//     <main>
//       <router-outlet></router-outlet>
//     </main>
//   `,
//   styles: [`
//     header { background: #333; color: white; padding: 1rem; }
//     h1 { margin: 0; }
//     nav { margin-top: 1rem; }
//     a { color: white; margin-right: 1rem; text-decoration: none; }
//     a:hover { text-decoration: underline; }
//     main { padding: 2rem; }
//   `]
// })
// export class AppComponent {}

//  ======================== crud-no-bootstrap ===============================================//
