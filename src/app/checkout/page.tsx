import PageHeader from '@/components/PageHeader';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';

export default function CheckoutPage() {
  return (
    <div className="page-container py-12 md:py-16">
      <PageHeader
        badge="Checkout"
        title="Finalizar"
        highlight="compra"
        description="Completa tus datos de facturación y selecciona tu método de pago preferido."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="glass-card rounded-2xl p-8 lg:col-span-3">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-white">
            <CreditCard className="h-5 w-5 text-a2red" />
            Detalles de Facturación
          </h2>
          <form className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                Nombre o Razón Social
              </label>
              <input type="text" className="input-field" placeholder="Empresa C.A." />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  RIF / Cédula
                </label>
                <input type="text" className="input-field" placeholder="J-12345678-9" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Teléfono
                </label>
                <input type="tel" className="input-field" placeholder="+58 412-000-0000" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                Correo Electrónico
              </label>
              <input type="email" className="input-field" placeholder="contacto@empresa.com" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                Método de Pago
              </label>
              <select className="input-field">
                <option value="pago_movil">Pago Móvil (Bs)</option>
                <option value="zelle">Zelle (USD)</option>
                <option value="binance">Binance Pay (USDT)</option>
                <option value="stripe">Tarjeta Internacional (Stripe)</option>
              </select>
            </div>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card sticky top-24 rounded-2xl p-8">
            <h2 className="mb-6 text-lg font-bold text-white">Resumen del Pedido</h2>

            <div className="space-y-4">
              {[
                { name: 'a2 Administrativo Configurable', price: 150.0 },
                { name: 'Módulo Punto de Venta', price: 80.0 },
              ].map((item) => (
                <div key={item.name} className="flex items-start justify-between gap-4 text-sm">
                  <span className="text-muted">{item.name}</span>
                  <span className="shrink-0 font-bold text-white">${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="my-6 border-t border-white/5 pt-6">
              <div className="flex justify-between text-lg">
                <span className="font-bold text-white">Total USD</span>
                <span className="text-2xl font-black text-a2red">$230.00</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted">Tasa BCV (Ref: 36.50)</span>
                <span className="text-muted">Bs. 8,395.00</span>
              </div>
            </div>

            <button type="button" className="btn-primary w-full !rounded-xl">
              <Lock className="h-4 w-4" />
              Confirmar Pedido
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
              <ShieldCheck className="h-3.5 w-3.5" />
              Pago seguro · Entorno Sandbox
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
