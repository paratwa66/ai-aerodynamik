#include "shim.h"
#include "xdirect/XFoil.h"
static XFoil*X=0;static Foil F;static double out[6];
extern "C"{
double* xf_out(){return out;} double* xf_x(){return F.x;} double* xf_y(){return F.y;}
int xf_foil(int n){F.n=n;if(!X)X=new XFoil();
 for(int k=0;k<n;k++){int a=k?k-1:0,b=k<n-1?k+1:n-1;double dx=F.x[b]-F.x[a],dy=F.y[b]-F.y[a],l=hypot(dx,dy);F.nx[k]=dy/l;F.ny[k]=-dx/l;}
 return X->InitXFoilGeometry(&F);}
int xf_start(double re,double ncrit){Polar p;p.m_Reynolds=re;p.m_ACrit=ncrit;X->InitXFoilAnalysis(&p);X->lvisc=true;X->lblini=false;X->lipan=false;return 1;}
int xf_alpha(double a,int lim){X->alfa=a*PI/180;X->lalfa=true;X->qinf=1;if(!X->specal())return 0;X->lwake=false;X->lvconv=false;
 if(!X->viscal())return 0;int it=0;while(it<lim&&!X->lvconv){if(X->ViscousIter())it++;else it=lim;}
 bool e=X->ViscalEnd();bool ok=e&&X->lvconv&&X->cd==X->cd&&X->cl==X->cl&&X->cd>0;if(!ok){X->lblini=false;X->lipan=false;}
 out[0]=X->cl;out[1]=X->cd;out[2]=X->cm;out[3]=X->xoctr[1];out[4]=X->xoctr[2];return ok?1:0;}
}
