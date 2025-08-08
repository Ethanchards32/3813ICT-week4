// src/app/app-module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { App } from './app';
import { Home } from './home/home';
import { Login } from './login/login';
import { Profile } from './profile/profile';

import { AppRoutingModule } from './app-routing-module';
import { CounterService } from './counter.service';

@NgModule({
  declarations: [App, Home, Login, Profile],
  imports: [BrowserModule, CommonModule, RouterModule, AppRoutingModule, FormsModule],
  providers: [CounterService],
  bootstrap: [App]
})
export class AppModule {}
