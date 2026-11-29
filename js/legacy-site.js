/* Transfer existing GitHub Pages links to the same public path on the official host. */
(function () {
    const legacyPath = /^\/ViewLingo(?=\/|$)/;
    if (location.hostname !== 'puritysb.github.io' || !legacyPath.test(location.pathname)) return;
    const destination = new URL('https://viewlingo.foundby.kr');
    destination.pathname = location.pathname.replace(legacyPath, '') || '/';
    destination.search = location.search;
    destination.hash = location.hash;
    location.replace(destination.href);
}());
