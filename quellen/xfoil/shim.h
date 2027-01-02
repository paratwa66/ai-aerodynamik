#pragma once
#include <cmath>
#include <cstdio>
#include <cstring>
#include <complex>
#include <algorithm>
#include "params.h"
struct QString{QString(){} template<class T>QString(const T&){} template<class...A>QString arg(A...)const{return *this;} QString operator+(const QString&)const{return *this;} QString operator+(const char*)const{return *this;} QString&operator+=(const QString&){return *this;} QString& operator=(const QString&){return *this;} int length()const{return 0;}template<class...A>int indexOf(A...)const{return -1;}};
inline QString operator+(const char*,const QString&s){return s;}
struct QIODevice{enum{WriteOnly=1,Text=2};};struct QFile{QFile(){}QFile(const QString&){}bool isOpen(){return false;}bool open(int){return false;}void close(){}template<class...A>void remove(A...){}}; struct QDir{static QString tempPath(){return QString();}};struct QDataStream{};struct QTextStream{QTextStream(QFile*){} template<class T>QTextStream&operator<<(const T&){return *this;}};
struct QObject{static QString tr(const char*){return QString();}}; struct QXDirect{static QString tr(const char*){return QString();}};
struct QMessageBox{enum{Ok};void setStandardButtons(int){}void setWindowTitle(QString){}void setText(QString){}int exec(){return 0;}template<class...A>static void warning(A...){}template<class...A>static void information(A...){}};
struct QCoreApplication{static void processEvents(){}};static QCoreApplication*qApp=0;
template<class T>T qAbs(T a){return a<0?-a:a;} template<class T>T qMax(T a,T b){return a>b?a:b;} template<class T>T qMin(T a,T b){return a<b?a:b;}

struct Foil{QString m_FoilName;int n,nb;double xb[604],yb[604];void InitFoil(){}double x[604],y[604],nx[604],ny[604];bool m_bTEFlap=false;double m_TEXHinge=100,m_TEYHinge=50,m_TEFlapAngle=0;void foilName(QString&){}};
struct Polar{double m_Reynolds,m_Mach=0,m_ACrit=9,m_XTop=1,m_XBot=1,m_ASpec=0;int m_ReType=1,m_MaType=1,m_PolarType=0;};
