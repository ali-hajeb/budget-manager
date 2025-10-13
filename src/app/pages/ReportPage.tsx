import { Document, Page, Text as PdfText, View, StyleSheet, Font, Image } from '@react-pdf/renderer';
import { CategoryType, IBudgetPopulated } from '../types/data';
import { numberWithCommas, toFarsiNumber } from '../utils/number';
import { shamsi, shamsiDateTime } from '../utils/date';
import getVazirRegularBase64 from '../constants/Vazirmatn-Regular.js';
import getVazirBoldBase64 from '../constants/Vazirmatn-Regular.js';
import logoImage from '../../../public/logo.png';

const Categories: Record<CategoryType, string> = {source: 'منبع', period: 'دوره', program: 'برنامه', operator: 'واحد اجرایی'};

Font.register({
    family: 'Vazir',
    fonts: [
        {src: 'data:font/truetype;base64,' + getVazirRegularBase64(), fontWeight: 'normal' }, // Adjust path based on your project structure
        {src: 'data:font/truetype;base64,' + getVazirBoldBase64(), fontWeight: 'bold'}, // Adjust path based on your project structure
    ]
});

// Font.register({
//     family: 'Vazir',
//     fonts: [
//         {src: '/fonts/Vazirmatn-Regular.ttf', fontWeight: 'normal' }, // Adjust path based on your project structure
//         {src: '/fonts/Vazirmatn-Bold.ttf', fontWeight: 'bold'}, // Adjust path based on your project structure
//     ]
// });

const styles = StyleSheet.create({
    page: {
        fontFamily: 'Vazir',
        direction: 'rtl', // Right-to-left for Persian
        padding: 30,
        fontSize: 12,
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
        textAlign: 'center',
    },
    subheader: {
        fontSize: 14,
        marginBottom: 10,
        textAlign: 'center',
    },
    table: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        border: '1px solid #000',
    },
    tableRow: {
        display: 'flex',
        flexDirection: 'row-reverse',
        borderBottom: '1px solid #000',
    },
    tableHeader: {
        backgroundColor: '#ccc',
        fontWeight: 'bold',
        padding: 4,
    },
    tableCell: {
        padding: 4,
        borderLeft: '1px solid #000',
        direction: 'rtl',
        textAlign: 'right',
        fontSize: 10,
        flex: 4, // Equal column widths; adjust as needed
    },
    tableCellHeader: {
        backgroundColor: '#ccc',
        fontSize: 11,
        fontWeight: "bold",
        flex: 1,
    },
    signBoxRow: {
        display: 'flex',
        flexDirection: 'row-reverse',
        gap: 20,
        justifyContent: 'space-evenly',
    },
    signBoxCell: {
        border: '1px solid #000',
        borderRadius: 8,
        padding: 8,
        flex: 1,
        paddingBottom: 40
    },
    listHeader: {
        fontSize: 10,
    },
    listCell: {
        textAlign: 'center',
        fontSize: 9
    },
    bold: {
        fontWeight: 'bold'
    },
    textCenter: {
        textAlign: 'center',
    },
    bgGrey: {
        backgroundColor: '#ccc',
    },
    summary: {
        marginTop: 20,
        textAlign: 'right',
    },
});

interface IBudgetPDFProps {
    title: string;
    budget: IBudgetPopulated;
    list: IBudgetPopulated[];
}


export function Page1({num}: {num: number}) {
    return <Document>
        <Page size={'A4'} style={styles.page}>
            <View>
                <PdfText style={styles.header}>فایل {num}</PdfText>
            </View>
        </Page>
    </Document>
}

export function Page2({title}: {title: string}) {
    return <Document>
        <Page size={'A4'} style={styles.page}>
            <View>
                <PdfText style={styles.header}>فایل ۲</PdfText>
                <PdfText style={styles.summary}>{title}</PdfText>
            </View>
        </Page>
    </Document>
}

export function ReportPage({title, budget, list}: IBudgetPDFProps) { 
    const { desc, value, remaining, code, action, date, source, program, operator, period} = budget;
    const data = {source, program, operator, period};

    console.log(list);

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <Image src={logoImage.src} style={{width: 96, height: 96, margin: '0 auto'}}/>
                <PdfText style={styles.header}>دانشکده علوم پزشکی بهبهان</PdfText>
                <PdfText style={styles.subheader}>{title}</PdfText>
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.bold, styles.bgGrey, styles.textCenter]}>
                            سند {action === 'withdrawal' ? "تخصیص اعتبار" 
                                : action === 'init' ? "منبع اعتبار" : "افزایش اعتبار"}
                        </PdfText>
                    </View>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableCellHeader]}>تاریخ چاپ</PdfText>
                        <PdfText style={styles.tableCell}>{toFarsiNumber(shamsiDateTime(new Date().toISOString()))}</PdfText>
                    </View>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableCellHeader]}>تاریخ ثبت</PdfText>
                        <PdfText style={styles.tableCell}>{toFarsiNumber(shamsi(date))}</PdfText>
                    </View>
                    {
                        Object.keys(data).map((item, i) => <View style={styles.tableRow} key={item}>
                            <PdfText style={[styles.tableCell, styles.tableCellHeader]}>{Categories[item as CategoryType]}</PdfText>
                            <PdfText style={styles.tableCell}>{data[item as CategoryType].title}</PdfText>
                        </View>)
                    }
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableCellHeader]}>شناسه اعتبار</PdfText>
                        <PdfText style={styles.tableCell}>{toFarsiNumber(code)}</PdfText>
                    </View>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableCellHeader]}>مبلغ</PdfText>
                        <PdfText style={styles.tableCell}>{toFarsiNumber(numberWithCommas(value))} ریال</PdfText>
                    </View>
                    { remaining && <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableCellHeader]}>مانده</PdfText>
                        <PdfText style={styles.tableCell}>{toFarsiNumber(numberWithCommas(remaining))} ریال</PdfText>
                    </View>}
                </View>
                <View style={styles.subheader}></View>
                {desc.desc &&
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.bold, styles.textCenter, styles.bgGrey]}>شرح</PdfText>
                    </View>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell]}>{desc.desc}</PdfText>
                    </View>
                    {
                        desc.items.map((item, i) => 
                            <View style={styles.tableRow} key={`${i}-${item.title}`}>
                                <PdfText style={[styles.tableCell, styles.tableCellHeader]}>{item.title}</PdfText>
                                <PdfText style={styles.tableCell}>{toFarsiNumber(item.value)}</PdfText>
                            </View>
                        )
                    }
                </View>
                }
                <View style={styles.subheader}></View>
                {
                    list?.length > 0 &&
                        <View>
                            <View style={styles.table}>
                                <View style={styles.tableRow}>
                                    <PdfText style={[styles.tableCell, styles.bold, styles.textCenter, styles.bgGrey]}>گزارش عملکرد</PdfText>
                                </View>
                                <View style={styles.tableRow}>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>ردیف</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>نوع</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>منبع</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>برنامه</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>دوره</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>واحد اجرایی</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>مبلغ (ریال)</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>شرح</PdfText>
                                    <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>تاریخ</PdfText>
                                </View>
                                {
                                    list.map((item, i) => <View style={styles.tableRow} key={item._id} break={i > 2}>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(i + 1)}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.action === 'withdrawal' ? 'تخصیص اعتبار' : 'افزایش اعتبار'}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.source.title}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.program.title}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.period.title}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.operator.title}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(numberWithCommas(item.value))}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{item.desc.desc}</PdfText>
                                        <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(shamsi(item.date))}</PdfText>
                                    </View>)
                                }
                            </View>
                        </View>
                }
                <View style={styles.subheader}></View>
                <View style={styles.signBoxRow} break={list.length >= 6} >
                    <View style={styles.signBoxCell}>
                        <PdfText style={[styles.textCenter, styles.bold]}>مدیر بودجه</PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                    </View>
                    <View style={styles.signBoxCell}>
                        <PdfText style={[styles.textCenter, styles.bold]}>معاونت توسعه</PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                    </View>
                </View>
            </Page>
        </Document>
    );
}

export interface ListReportPageProps {
    title: string;
    items: IBudgetPopulated[]
}

export function ListReportPage({title, items}: ListReportPageProps) {
    return (
        <Document>
            <Page size={'A4'} orientation='landscape' style={styles.page}>
                <Image src={logoImage.src} style={{width: 96, height: 96, margin: '0 auto'}}/>
                <PdfText style={styles.header}>دانشکده علوم پزشکی بهبهان</PdfText>
                <PdfText style={styles.subheader}>{title}</PdfText>
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>ردیف</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>شناسه</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>منبع</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>برنامه</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>دوره</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>واحد اجرایی</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>مبلغ (ریال)</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>مانده (ریال)</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>شرح</PdfText>
                        <PdfText style={[styles.tableCell, styles.tableHeader, styles.listHeader]}>تاریخ</PdfText>
                    </View>
                    {items && items.map((item, i) => 
                        <View style={styles.tableRow} key={i}>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(i + 1)}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.code}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.source.title}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.program.title}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.period.title}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.operator.title}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(numberWithCommas(item.value))}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(numberWithCommas(item.remaining || 0))}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{item.desc.desc}</PdfText>
                            <PdfText style={[styles.tableCell, styles.listCell]}>{toFarsiNumber(shamsi(item.date))}</PdfText>
                        </View>)
                    }
                </View>
                <View style={styles.subheader}></View>
                <View style={styles.signBoxRow} break={items.length >= 11} >
                    <View style={styles.signBoxCell}>
                        <PdfText style={[styles.textCenter, styles.bold]}>مدیر بودجه</PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                    </View>
                    <View style={styles.signBoxCell}>
                        <PdfText style={[styles.textCenter, styles.bold]}>معاونت توسعه</PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                        <PdfText style={[styles.textCenter, styles.bold]}></PdfText>
                    </View>
                </View>
            </Page>
        </Document>
    );
}
