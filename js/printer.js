// Default Set: loose PHP chain — blank/==0 → "no"
var formatPrinterDefaultSet = function(colNumber, row){
    var col = $('td:eq('+colNumber+')', row),
        defaultset = col.html();
    defaultset = defaultset == 'yes' ? i18n.t('yes') :
    defaultset = defaultset == 1 ? i18n.t('yes') :
    defaultset = defaultset == 0 ? i18n.t('no') :
    (defaultset == 'no' ? i18n.t('no') : '');
    col.html(defaultset);
}

// Shared: strict "1" / "0" only
var formatPrinterShared = function(colNumber, row){
    var col = $('td:eq('+colNumber+')', row),
        printersharing = col.html();
    printersharing = printersharing == "1" ? i18n.t('yes') :
    (printersharing == "0" ? i18n.t('no') : '');
    col.html(printersharing);
}

var formatPrinterStatus = function(colNumber, row){
    var col = $('td:eq('+colNumber+')', row),
        printerstatus = col.html();
    printerstatus = printerstatus == 'idle' ? i18n.t('printer.idle') :
    printerstatus = printerstatus == 'error' ? i18n.t('printer.error') :
    printerstatus = printerstatus == 'in use' ? i18n.t('printer.in_use') :
    (printerstatus == 'offline' ? i18n.t('printer.offline') : printerstatus);
    col.html(printerstatus);
}

// Match PHP: link only when serial is non-empty; otherwise plain name (or "No Name")
var formatPrinterClientDetail = function(colNumber, row){
    var col = $('td:eq('+colNumber+')', row),
        name = col.html();
    if (name == '') { name = "No Name"; }
    var sn = $('td:eq('+(colNumber+1)+')', row).html();
    if (sn) {
        col.html(mr.getClientDetailLink(name, sn, mr.listingFormatter.getTabLink(colNumber)));
    } else {
        col.html(name);
    }
}
