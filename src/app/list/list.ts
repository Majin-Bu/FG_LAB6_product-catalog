import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  products = [
    { id: 1, name: 'Air Jordan 1 Retro High "Chicago"', price: 1088, location: 'USA', image: 'https://cdn-images.farfetch-contents.com/13/15/76/97/13157697_21516296_1000.jpg' },
    { id: 2, name: 'Air Jordan 1 Mid Older Kids (GS) "Sky J Purple"', price: 150, location: 'USA', image: 'https://images.prodirectsport.com/ProductImages/Main/1000492_Main_Thumb_1650526.jpg' },
    { id: 3, name: 'Air Jordan 4 Black Cat', price: 220, location: 'UK', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/54305240-713c-4035-9ee6-7807f1e543a9/air-jordan-iv-black-cat-release-date.jpg' },
    { id: 4, name: 'Air Jordan 4 White Oreo', price: 210, location: 'USA', image: 'https://limitedresell.com/3527-full_default/air-jordan-4-retro-white-oreo-2021.jpg' },
    { id: 5, name: 'Air Jordan 5 Fire Red', price: 200, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/a598df60-8211-47cc-8657-dd2afdbb6a65/air-jordan-5-fire-red-release-date.jpg' },
    { id: 6, name: 'Air Jordan 5 Grape', price: 210, location: 'PH', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/1ac96b4c-fde2-4bae-bca6-a4766922990a/air-jordan-5-grape-hq7978-100-release-date.jpg' },
    { id: 7, name: 'Air Jordan 6 Infrared', price: 220, location: 'USA', image: 'https://sneakerbardetroit.com/wp-content/uploads/2019/01/Air-Jordan-6-Black-Infrared-2019-Retro-384664-060-Release-Date-Price-4.jpg' },
    { id: 8, name: 'Air Jordan 6 Carmine', price: 210, location: 'UK', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/cfbf6422-667a-4942-a63d-65d566a33e50/air-jordan-6-carmine-release-date.jpg' },
    { id: 9, name: 'Air Jordan 7 Bordeaux', price: 190, location: 'USA', image: 'https://sneakerhistory.com/wp-content/uploads/2015/07/1992-game-worn-and-autographed-air-jordan-7-bordeaux.jpg' },
    { id: 10, name: 'Air Jordan 7 Cardinal', price: 200, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/f8753274-dcc1-46d0-a930-25ac38b9640d/air-jordan-7-cardinal-cu9307-106-release-date.jpg' },
    { id: 11, name: 'Air Jordan 8 Aqua', price: 210, location: 'PH', image: 'https://titan22.com/cdn/shop/files/5_3d64d7fc-75db-4fb7-b4af-9cdb522d5025_1082x.png?v=1753774064' },
    { id: 12, name: 'Air Jordan 8 Playoffs', price: 220, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/18b6719b-2159-41f1-bf62-aa131ba630e8/air-jordan-8-playoffs-305381-062-release-date.jpg' },
    { id: 13, name: 'Air Jordan 9 Space Jam', price: 190, location: 'UK', image: 'https://sneakernews.com/wp-content/uploads/2016/11/air-jordan-9-space-jam-retro-official-photos-01.jpg' },
    { id: 14, name: 'Air Jordan 9 Cool Grey', price: 200, location: 'USA', image: 'https://images.complex.com/complex/image/upload/ar_1.91,c_fill,g_auto,q_auto,w_1200/v1740849598/Screenshot_2025-03-01_at_12.09.39_PM_liziu9' },
    { id: 15, name: 'Air Jordan 10 Chicago', price: 190, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/wm27k9vlxfwucox11obx/air-jordan-10-retro-chicago-release-date.jpg' },
    { id: 16, name: 'Air Jordan 10 Shadow', price: 200, location: 'PH', image: 'https://sneakerbardetroit.com/wp-content/uploads/2024/08/Air-Jordan-10-Shadow-2025-Release-Date-2.jpg' },
    { id: 17, name: 'Air Jordan 11 Concord', price: 250, location: 'USA', image: 'https://static.nike.com/a/images/t_prod_ss/w_960,c_limit,f_auto/ma6a6eh0kybnnryd07ty/air-jordan-11-retro-low-concord-release-date.jpg' },
    { id: 18, name: 'Air Jordan 11 Bred', price: 260, location: 'USA', image: 'https://www.designscene.net/wp-content/uploads/2024/10/Untitled-3-8.jpg' },
    { id: 19, name: 'Air Jordan 11 Space Jam', price: 270, location: 'UK', image: 'https://sneakerbardetroit.com/wp-content/uploads/2021/07/Michael-Jordan-Air-Jordan-11-Space-Jam-Player-Sample.jpg' },
    { id: 20, name: 'Air Jordan 11 Legend Blue', price: 280, location: 'USA', image: 'https://titan22.com/cdn/shop/files/5_92c4f6d2-4893-446d-a18c-a250c3a39da9_1082x.png?v=1733534733' },
    { id: 21, name: 'Air Jordan 12 Flu Game', price: 200, location: 'USA', image: 'https://snkrdunk.s3.ap-northeast-1.amazonaws.com/en/magazine/wp-content/uploads/2024/04/08130709/Nike-Air-Jordan-12-Flu-Game4.webp' },
    { id: 22, name: 'Air Jordan 12 Taxi', price: 210, location: 'PH', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/j8qajkv5h03rv3wbddvp/air-jordan-12-retro-taxi-release-date.jpg' },
    { id: 23, name: 'Air Jordan 12 Playoffs', price: 220, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/fbed7d1f-3be5-4a60-b178-ba54232841a7/air-jordan-12-playoffs-ct8013-006-release-date.jpg' },
    { id: 24, name: 'Air Jordan 13 He Got Game', price: 190, location: 'USA', image: 'https://image-cdn.hypb.st/https%3A%2F%2Fhypebeast.com%2Fimage%2F2017%2F09%2Fair-jordan-13-he-got-game-tw.jpg?w=960&cbr=1&q=90&fit=max' },
    { id: 25, name: 'Air Jordan 13 Bred', price: 200, location: 'UK', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/hejbsi8tknpohhr1sbtx/air-jordan-13-retro-bred-2017-release-date.jpg' },
    { id: 26, name: 'Air Jordan 13 Flint', price: 210, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/c3c04056-933f-4e51-abbb-125babd084fd/air-jordan-13-retro-flint-grey-release-date.jpg' },
    { id: 27, name: 'Air Jordan 14 Last Shot', price: 220, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/becar4yo1ihkkcnqv3k7/air-jordan-14-last-shot-art-of-a-champion-release-date.jpg' },
    { id: 28, name: 'Air Jordan 14 Black Toe', price: 230, location: 'PH', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/7b54b3e1-4cbb-427c-8fe9-fe0d40bf44fe/air-jordan-14-black-toe-487471-160-release-date.jpg' },
    { id: 29, name: 'Air Jordan 14 Candy Cane', price: 240, location: 'USA', image: 'https://cdn-images.farfetch-contents.com/14/08/06/77/14080677_18663030_1000.jpg' },
    { id: 30, name: 'Air Jordan 14 Oxidized Green', price: 250, location: 'USA', image: 'https://static.nike.com/a/images/w_1280,q_auto,f_auto/wanmad7h2o43wkhppe3b/air-jordan-14-retro-oxidized-green-release-date.jpg' },
  ];

}
