import { Routes } from '@angular/router';
import { LandingComponent } from './component/landing/landing.component';
import { GalleryComponent } from './component/gallery/gallery.component';
import { GameComponent } from './component/game/game.component';
import { ProposalComponent } from './component/propsal/propsal.component';


export const routes: Routes = [
  { path: '', component: LandingComponent, data: { animation: 'Landing' } },
  { path: 'memories', component: GalleryComponent, data: { animation: 'Gallery' } },
  { path: 'game', component: GameComponent, data: { animation: 'Game' } },
  { path: 'proposal', component: ProposalComponent, data: { animation: 'Proposal' } },
  { path: '**', redirectTo: '' }
];
