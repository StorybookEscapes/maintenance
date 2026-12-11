// Old Google enrollment is retired. Vendor hashes are not handled here.
(function(){
  'use strict';
  if(!/^#(?:v|pv|cv)\//.test(location.hash)) location.replace('https://storybook-webhook.vercel.app/maintenance/');
})();
