import FacturacionService from "./facturacion.service.js";

const FacturacionController = {
  crearFactura: async (req, res) => {
    try {
      const nuevaFactura = await FacturacionService.createFactura(req.body);
      res.status(201).json(nuevaFactura);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  agregarItem: async (req, res) => {
    try {
      const factura_id = req.params.id_factura;
      const itemData = { ...req.body, factura_id };
      const resultado = await FacturacionService.addItemToFactura(itemData);
      res.status(201).json(resultado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  obtenerFacturaCompleta: async (req, res) => {
    try {
      const factura = await FacturacionService.getFacturaCompletaById(
        req.params.id_factura
      );
      if (!factura) {
        return res.status(404).json({ message: "Factura no encontrada." });
      }
      res.status(200).json(factura);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default FacturacionController;
