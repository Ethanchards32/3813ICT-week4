// src/app/app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { Home } from './home/home';
import { Login } from './login/login';
import { Profile } from './profile/profile';

import { AppRoutingModule } from './app-routing-module';
import { CounterService } from './counter.service';

@NgModule({
  declarations: [App, Home, Login, Profile],
  imports: [
    BrowserModule,FormsModule, HttpClientModule, AppRoutingModule],
  providers: [CounterService],
  bootstrap: [App]
})
export class AppModule {}
