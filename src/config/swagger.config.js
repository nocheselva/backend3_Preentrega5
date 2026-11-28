import {
  DELIVERY_STATUS,
  MOCK_COLLECTIONS,
  ORDER_PRIORITY,
  ORDER_STATUS,
  PRODUCT_STATUS,
  USER_ROLES,
} from '../constants/index.js';

const PORT = process.env.PORT || 8080;

export const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'ShipNow API',
    version: '1.0.0',
    description:
      'API de gestión logística y envíos ShipNow. Expone endpoints para administración de usuarios, catálogo de productos, generación/carga de datos de prueba (mocks y seed) y diagnóstico de logging con Winston. Nota: los modelos de pedidos (Order) y entregas (Delivery) están definidos en la capa de datos y son generados/insertados por el módulo de Mocks, sin rutas CRUD independientes montadas en esta versión.',
  },
  servers: [
    {
      url: `http://localhost:${PORT}`,
      description: 'Servidor local de desarrollo',
    },
  ],
  tags: [
    {
      name: 'Users',
      description: 'Operaciones de gestión de usuarios y repartidores (couriers) en ShipNow.',
    },
    {
      name: 'Orders',
      description:
        'Esquema de dominio de pedidos de envío. Actualmente no expone endpoints propios en app.js; los pedidos de prueba se generan y cargan mediante /api/mocks.',
    },
    {
      name: 'Deliveries',
      description:
        'Esquema de dominio de entregas y seguimiento de envíos. Actualmente no expone endpoints propios en app.js; las entregas de prueba se generan y cargan mediante /api/mocks.',
    },
    {
      name: 'Mocks',
      description:
        'Generación en memoria (GET) y carga masiva en MongoDB (POST /api/mocks/seed) de datos ficticios para pruebas.',
    },
    {
      name: 'Logger',
      description:
        'Herramienta técnica de validación para probar los niveles y transportes del logger (Winston). No es una funcionalidad de negocio.',
    },
    {
      name: 'Products',
      description: 'Gestión del catálogo de productos y insumos disponibles para envíos.',
    },
  ],
  components: {
    schemas: {
      UserInput: {
        type: 'object',
        required: ['firstName', 'lastName', 'email', 'password'],
        properties: {
          firstName: { type: 'string', example: 'Valeria' },
          lastName: { type: 'string', example: 'Quispe' },
          email: { type: 'string', format: 'email', example: 'valeria.quispe@shipnow.pe' },
          password: { type: 'string', format: 'password', example: 'ClaveSegura123!' },
          role: {
            type: 'string',
            enum: Object.values(USER_ROLES),
            default: USER_ROLES.USER,
            example: USER_ROLES.USER,
          },
          isActive: { type: 'boolean', default: true, example: true },
        },
      },
      UserUpdateInput: {
        type: 'object',
        properties: {
          firstName: { type: 'string', example: 'Valeria' },
          lastName: { type: 'string', example: 'Quispe' },
          email: { type: 'string', format: 'email', example: 'valeria.quispe@shipnow.pe' },
          password: { type: 'string', format: 'password', example: 'NuevaClave123!' },
          role: { type: 'string', enum: Object.values(USER_ROLES), example: USER_ROLES.COURIER },
          isActive: { type: 'boolean', example: true },
        },
      },
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d0' },
          firstName: { type: 'string', example: 'Valeria' },
          lastName: { type: 'string', example: 'Quispe' },
          email: { type: 'string', format: 'email', example: 'valeria.quispe@shipnow.pe' },
          role: { type: 'string', enum: Object.values(USER_ROLES), example: USER_ROLES.USER },
          isActive: { type: 'boolean', example: true },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      OrderItem: {
        type: 'object',
        required: ['title', 'quantity', 'unitPrice'],
        properties: {
          productId: { type: 'string', nullable: true, example: '6748a1b2c3d4e5f6a7b8c9d1' },
          title: { type: 'string', example: 'Caja reforzada mediana' },
          quantity: { type: 'integer', minimum: 1, example: 2 },
          unitPrice: { type: 'number', minimum: 0, example: 12.5 },
        },
      },
      Order: {
        type: 'object',
        required: ['code', 'userId', 'items', 'totalAmount', 'shippingAddress'],
        properties: {
          _id: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d2' },
          code: { type: 'string', example: 'ORD-M3X9A1-1' },
          userId: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d0' },
          items: {
            type: 'array',
            minItems: 1,
            items: { $ref: '#/components/schemas/OrderItem' },
          },
          totalAmount: { type: 'number', minimum: 0, example: 25 },
          shippingAddress: { type: 'string', example: 'Av. Ejército 412, Cayma' },
          status: {
            type: 'string',
            enum: Object.values(ORDER_STATUS),
            default: ORDER_STATUS.PENDING,
            example: ORDER_STATUS.PENDING,
          },
          priority: {
            type: 'string',
            enum: Object.values(ORDER_PRIORITY),
            default: ORDER_PRIORITY.MEDIUM,
            example: ORDER_PRIORITY.HIGH,
          },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Delivery: {
        type: 'object',
        required: ['trackingCode', 'orderId', 'destinationAddress', 'estimatedDeliveryAt'],
        properties: {
          _id: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d3' },
          trackingCode: { type: 'string', example: 'SHP-M3X9A1-1' },
          orderId: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d2' },
          courierId: { type: 'string', nullable: true, example: '6748a1b2c3d4e5f6a7b8c9d4' },
          destinationAddress: { type: 'string', example: 'Calle Santa Catalina 208, Cercado' },
          status: {
            type: 'string',
            enum: Object.values(DELIVERY_STATUS),
            default: DELIVERY_STATUS.ASSIGNED,
            example: DELIVERY_STATUS.IN_TRANSIT,
          },
          estimatedDeliveryAt: { type: 'string', format: 'date-time' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      ProductInput: {
        type: 'object',
        required: ['title', 'description', 'code', 'price', 'stock', 'category'],
        properties: {
          title: { type: 'string', example: 'Caja reforzada mediana' },
          description: { type: 'string', example: 'Caja de cartón corrugado doble onda' },
          code: { type: 'string', example: 'CAJ-MED-01' },
          price: { type: 'number', minimum: 0, example: 12.5 },
          stock: { type: 'integer', minimum: 0, example: 50 },
          category: { type: 'string', example: 'Empaques' },
        },
      },
      Product: {
        type: 'object',
        properties: {
          _id: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d5' },
          title: { type: 'string', example: 'Caja reforzada mediana' },
          description: { type: 'string', example: 'Caja de cartón corrugado doble onda' },
          code: { type: 'string', example: 'CAJ-MED-01' },
          price: { type: 'number', example: 12.5 },
          stock: { type: 'integer', example: 50 },
          category: { type: 'string', example: 'Empaques' },
          status: {
            type: 'string',
            enum: Object.values(PRODUCT_STATUS),
            example: PRODUCT_STATUS.AVAILABLE,
          },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      SeedRequestBody: {
        type: 'object',
        properties: {
          coleccion: {
            type: 'string',
            enum: Object.values(MOCK_COLLECTIONS),
            description:
              'Colección a poblar en MongoDB (también puede enviarse por query param ?coleccion=).',
            example: 'users',
          },
          qty: {
            type: 'integer',
            minimum: 1,
            maximum: 100,
            description: 'Cantidad de registros a insertar (entre 1 y 100).',
            example: 5,
          },
        },
      },
      StatusSuccessResponse: {
        type: 'object',
        properties: {
          status: { type: 'string', example: 'success' },
          payload: { oneOf: [{ type: 'object' }, { type: 'array', items: {} }] },
        },
      },
      StatusErrorResponse: {
        type: 'object',
        description:
          'Formato devuelto por errores lanzados en UserService / ProductService cuando no pasan por errorMiddleware.',
        properties: {
          status: { type: 'string', example: 'error' },
          message: { type: 'string', example: 'Usuario no encontrado.' },
        },
      },
      OkErrorResponse: {
        type: 'object',
        description:
          'Formato estándar del middleware global de errores y rutas de Mocks/404.',
        properties: {
          ok: { type: 'boolean', example: false },
          error: {
            type: 'object',
            required: ['code', 'type', 'message', 'details'],
            properties: {
              code: {
                type: 'string',
                example: 'INVALID_MOCK_QTY',
                enum: [
                  'RESOURCE_NOT_FOUND',
                  'ROUTE_NOT_FOUND',
                  'USER_NOT_FOUND',
                  'ORDER_NOT_FOUND',
                  'DELIVERY_NOT_FOUND',
                  'VALIDATION_ERROR',
                  'INVALID_IDENTIFIER',
                  'INVALID_MOCK_QTY',
                  'INVALID_MOCK_COLLECTION',
                  'INVALID_STATE',
                  'DUPLICATE_KEY',
                  'CONFLICT_ERROR',
                  'DATABASE_ERROR',
                  'INTERNAL_SERVER_ERROR',
                ],
              },
              type: {
                type: 'string',
                example: 'VALIDATION_ERROR',
                enum: [
                  'NOT_FOUND',
                  'VALIDATION_ERROR',
                  'INVALID_STATE',
                  'CONFLICT',
                  'DATABASE_ERROR',
                  'INTERNAL_ERROR',
                ],
              },
              message: {
                type: 'string',
                example: 'La cantidad (-3) debe ser mayor que cero. No se permiten valores negativos ni cero.',
              },
              details: { nullable: true, example: null },
            },
          },
        },
      },
    },
    parameters: {
      QtyQuery: {
        name: 'qty',
        in: 'query',
        required: false,
        description: 'Cantidad de elementos a generar o insertar. Debe ser un entero entre 1 y 100.',
        schema: { type: 'integer', minimum: 1, maximum: 100, example: 5 },
      },
      ColeccionQuery: {
        name: 'coleccion',
        in: 'query',
        required: false,
        description: 'Colección destino para el seed: users, orders, deliveries o all.',
        schema: {
          type: 'string',
          enum: Object.values(MOCK_COLLECTIONS),
          example: 'users',
        },
      },
    },
  },
  paths: {
    '/api/users': {
      get: {
        tags: ['Users'],
        summary: 'Listar usuarios activos',
        description: 'Obtiene todos los usuarios activos sin exponer el campo password.',
        responses: {
          200: {
            description: 'Lista de usuarios activos.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { type: 'array', items: { $ref: '#/components/schemas/User' } },
                  },
                },
              },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      post: {
        tags: ['Users'],
        summary: 'Crear un usuario',
        description: 'Registra un usuario nuevo con contraseña hasheada y rol válido.',
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/UserInput' } },
          },
        },
        responses: {
          201: {
            description: 'Usuario creado correctamente.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/User' },
                  },
                },
              },
            },
          },
          400: {
            description: 'Correo electrónico ya registrado o error de validación.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno o de base de datos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/users/{uid}': {
      get: {
        tags: ['Users'],
        summary: 'Obtener usuario por ID',
        description: 'Busca un usuario activo por su identificador.',
        parameters: [
          {
            name: 'uid',
            in: 'path',
            required: true,
            description: 'ID del usuario',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d0' },
          },
        ],
        responses: {
          200: {
            description: 'Usuario encontrado.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/User' },
                  },
                },
              },
            },
          },
          404: {
            description: 'Usuario no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno o formato de ID inválido en base de datos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Actualizar usuario por ID',
        description: 'Actualiza los datos de un usuario existente.',
        parameters: [
          {
            name: 'uid',
            in: 'path',
            required: true,
            description: 'ID del usuario',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d0' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/UserUpdateInput' } },
          },
        },
        responses: {
          200: {
            description: 'Usuario actualizado.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/User' },
                  },
                },
              },
            },
          },
          404: {
            description: 'Usuario no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno o de validación de base de datos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      delete: {
        tags: ['Users'],
        summary: 'Desactivar usuario por ID',
        description: 'Marca al usuario como inactivo (isActive: false).',
        parameters: [
          {
            name: 'uid',
            in: 'path',
            required: true,
            description: 'ID del usuario',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d0' },
          },
        ],
        responses: {
          200: {
            description: 'Usuario desactivado correctamente.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    message: { type: 'string', example: 'Usuario desactivado correctamente.' },
                  },
                },
              },
            },
          },
          404: {
            description: 'Usuario no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/mocks/users': {
      get: {
        tags: ['Mocks'],
        summary: 'Generar usuarios mock en memoria',
        description: 'Devuelve un arreglo simulado de usuarios sin persistir en MongoDB.',
        parameters: [{ $ref: '#/components/parameters/QtyQuery' }],
        responses: {
          200: {
            description: 'Usuarios simulados generados.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    data: { type: 'array', items: { $ref: '#/components/schemas/User' } },
                  },
                },
              },
            },
          },
          400: {
            description: 'Cantidad inválida (INVALID_MOCK_QTY).',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/mocks/couriers': {
      get: {
        tags: ['Mocks'],
        summary: 'Generar repartidores (couriers) mock en memoria',
        description: 'Devuelve un arreglo simulado de usuarios con rol COURIER sin persistir en MongoDB.',
        parameters: [{ $ref: '#/components/parameters/QtyQuery' }],
        responses: {
          200: {
            description: 'Repartidores simulados generados.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    data: { type: 'array', items: { $ref: '#/components/schemas/User' } },
                  },
                },
              },
            },
          },
          400: {
            description: 'Cantidad inválida (INVALID_MOCK_QTY).',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/mocks/orders': {
      get: {
        tags: ['Mocks', 'Orders'],
        summary: 'Generar pedidos (orders) mock en memoria',
        description: 'Genera pedidos simulados con ítems y total sin guardarlos en la base de datos.',
        parameters: [{ $ref: '#/components/parameters/QtyQuery' }],
        responses: {
          200: {
            description: 'Pedidos simulados generados.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    data: { type: 'array', items: { $ref: '#/components/schemas/Order' } },
                  },
                },
              },
            },
          },
          400: {
            description: 'Cantidad inválida (INVALID_MOCK_QTY).',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/mocks/deliveries': {
      get: {
        tags: ['Mocks', 'Deliveries'],
        summary: 'Generar entregas (deliveries) mock en memoria',
        description: 'Genera entregas simuladas con código de seguimiento y estado sin guardar en MongoDB.',
        parameters: [{ $ref: '#/components/parameters/QtyQuery' }],
        responses: {
          200: {
            description: 'Entregas simuladas generadas.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    data: { type: 'array', items: { $ref: '#/components/schemas/Delivery' } },
                  },
                },
              },
            },
          },
          400: {
            description: 'Cantidad inválida (INVALID_MOCK_QTY).',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/mocks/seed': {
      post: {
        tags: ['Mocks', 'Orders', 'Deliveries'],
        summary: 'Insertar datos mock en MongoDB',
        description:
          'Inserta registros de prueba en MongoDB según coleccion (users, orders, deliveries o all) y qty (1 a 100). Acepta coleccion y qty por query o body.',
        parameters: [
          { $ref: '#/components/parameters/QtyQuery' },
          { $ref: '#/components/parameters/ColeccionQuery' },
        ],
        requestBody: {
          required: false,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/SeedRequestBody' } },
          },
        },
        responses: {
          201: {
            description: 'Datos insertados correctamente en MongoDB.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    insertados: { type: 'integer', example: 5 },
                    coleccion: { type: 'string', example: 'users' },
                    detalle: {
                      type: 'object',
                      description: 'Presente cuando coleccion es "all".',
                      properties: {
                        users: { type: 'integer', example: 5 },
                        orders: { type: 'integer', example: 5 },
                        deliveries: { type: 'integer', example: 5 },
                      },
                    },
                  },
                },
              },
            },
          },
          400: {
            description: 'Cantidad inválida (INVALID_MOCK_QTY) o colección inválida (INVALID_MOCK_COLLECTION).',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
          500: {
            description: 'Error al operar con la base de datos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/logger-test': {
      get: {
        tags: ['Logger'],
        summary: 'Probar emisión de logs en todos los niveles',
        description:
          'Herramienta de validación técnica para verificar la salida de Winston en consola y archivos (logs/error.log y logs/app-YYYY-MM-DD.log) en los niveles debug, http, info, warning, error y fatal. No forma parte de la lógica de negocio.',
        responses: {
          200: {
            description: 'Logs de prueba emitidos.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    message: {
                      type: 'string',
                      example:
                        'Se emitieron logs en los niveles debug, http, info, warning, error y fatal.',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: 'Listar productos activos',
        description: 'Obtiene productos no descontinuados. Opcionalmente filtra por disponibles con stock.',
        parameters: [
          {
            name: 'available',
            in: 'query',
            required: false,
            description: 'Si es "true", filtra productos AVAILABLE con stock > 0.',
            schema: { type: 'string', enum: ['true', 'false'], example: 'true' },
          },
        ],
        responses: {
          200: {
            description: 'Lista de productos.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { type: 'array', items: { $ref: '#/components/schemas/Product' } },
                  },
                },
              },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      post: {
        tags: ['Products'],
        summary: 'Crear un producto',
        description: 'Crea un producto verificando que el código (code) no exista.',
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } },
          },
        },
        responses: {
          201: {
            description: 'Producto creado.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/Product' },
                  },
                },
              },
            },
          },
          400: {
            description: 'Código de producto duplicado o datos inválidos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
    },
    '/api/products/{pid}': {
      get: {
        tags: ['Products'],
        summary: 'Obtener producto por ID',
        description: 'Obtiene un producto activo por su identificador.',
        parameters: [
          {
            name: 'pid',
            in: 'path',
            required: true,
            description: 'ID del producto',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d5' },
          },
        ],
        responses: {
          200: {
            description: 'Producto encontrado.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/Product' },
                  },
                },
              },
            },
          },
          404: {
            description: 'Producto no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno o formato de ID inválido en base de datos.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      put: {
        tags: ['Products'],
        summary: 'Actualizar producto por ID',
        description: 'Actualiza campos del producto y recalcula su estado según el stock si se envía.',
        parameters: [
          {
            name: 'pid',
            in: 'path',
            required: true,
            description: 'ID del producto',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d5' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } },
          },
        },
        responses: {
          200: {
            description: 'Producto actualizado.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    payload: { $ref: '#/components/schemas/Product' },
                  },
                },
              },
            },
          },
          400: {
            description: 'Stock negativo u otro error de validación.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          404: {
            description: 'Producto no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
      delete: {
        tags: ['Products'],
        summary: 'Descontinuar producto por ID',
        description: 'Realiza un borrado lógico marcando el producto como DISCONTINUED.',
        parameters: [
          {
            name: 'pid',
            in: 'path',
            required: true,
            description: 'ID del producto',
            schema: { type: 'string', example: '6748a1b2c3d4e5f6a7b8c9d5' },
          },
        ],
        responses: {
          200: {
            description: 'Producto descontinuado correctamente.',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'success' },
                    message: { type: 'string', example: 'Producto descontinuado correctamente.' },
                  },
                },
              },
            },
          },
          404: {
            description: 'Producto no encontrado.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
          500: {
            description: 'Error interno del servidor.',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/StatusErrorResponse' } },
            },
          },
        },
      },
    },
  },
};