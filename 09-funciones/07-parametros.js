/**
 * url
 * bucket: amazon S3
 * port 80
 */
const config = {
    url: 'https://www.youtube.com/',
}
function configurarAPI(url, bucket, port) {
 return `${url}`;
}

console.log(configurarAPI());
console.log(configurarAPI('https://chaomundo.io'));