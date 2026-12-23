export function GET(request) {
  const url = new URL(request.url);
    const mapping={salon:'salons',restaurant:'cafes',clinic:'therapy-practices',gym:'fitness-studios',coaching:'education',hotel:'hospitality',pet:'pet-care',auto:'automotive',home_services:'home-services',professional:'professionals',events:'events',retail:'retail',other:'other-businesses'};
    return Response.json(Object.entries(mapping).map(([niche,slug])=>({niche,url:new URL('/for/'+slug,url).href})));
}
