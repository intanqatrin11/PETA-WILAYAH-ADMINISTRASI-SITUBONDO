var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Situbondo_1 = new ol.format.GeoJSON();
var features_Situbondo_1 = format_Situbondo_1.readFeatures(json_Situbondo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Situbondo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Situbondo_1.addFeatures(features_Situbondo_1);
var lyr_Situbondo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Situbondo_1, 
                style: style_Situbondo_1,
                popuplayertitle: 'Situbondo',
                interactive: true,
    title: 'Situbondo<br />\
    <img src="styles/legend/Situbondo_1_0.png" /> ARJASA<br />\
    <img src="styles/legend/Situbondo_1_1.png" /> ASEMBAGUS<br />\
    <img src="styles/legend/Situbondo_1_2.png" /> BANYUPUTIH<br />\
    <img src="styles/legend/Situbondo_1_3.png" /> BESUKI<br />\
    <img src="styles/legend/Situbondo_1_4.png" /> BUNGATAN<br />\
    <img src="styles/legend/Situbondo_1_5.png" /> JANGKAR<br />\
    <img src="styles/legend/Situbondo_1_6.png" /> JATIBANTENG<br />\
    <img src="styles/legend/Situbondo_1_7.png" /> KAPONGAN<br />\
    <img src="styles/legend/Situbondo_1_8.png" /> KENDIT<br />\
    <img src="styles/legend/Situbondo_1_9.png" /> MANGARAN<br />\
    <img src="styles/legend/Situbondo_1_10.png" /> MLANDINGAN<br />\
    <img src="styles/legend/Situbondo_1_11.png" /> PANJI<br />\
    <img src="styles/legend/Situbondo_1_12.png" /> SITUBONDO<br />\
    <img src="styles/legend/Situbondo_1_13.png" /> SUBOH<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Situbondo_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Situbondo_1];
lyr_Situbondo_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Situbondo_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Situbondo_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'inline label - always visible', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Situbondo_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});