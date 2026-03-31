import { http, HttpResponse } from 'msw';
import { IProduct } from '../app/store/interfaces/IProduct';
import { IMission } from '../app/missions/interfaces/IMission';

// Dados básicos do seu "Usuário Herói"
const mockTasks = [
  { id: 1, title: 'Finalizar tela de Dashboard', xp: 50, status: 'done' },
  { id: 2, title: 'Configurar MSW no Angular', xp: 100, status: 'in-progress' },
];

const mockUser = {
  name: 'Rebecca Moura',
  level: 5,
  totalXp: 1250,
  avatar: 'assets/avatar.png'
};

// const mockProducts = [
//     {
//         id: 1,
//         title: "Produto um",
//         description: "Descrição um",
//         value: 50
//     },
//     {
//         id: 2,
//         title: "Produto dois",
//         description: "Descrição dois",
//         value: 25
//     },
//     {
//         id: 3,
//         title: "Produto três",
//         description: "Descrição três",
//         value: 50
//     },
//     {
//         id: 4,
//         title: "Produto quatro",
//         description: "Descrição quatro",
//         value: 25
//     }
// ];


const getStoredMissions = () => {
    const initialMissions = [
        {
            id: 1,
            title: "Missão um",
            description: "Descrição um",
            value: 50
        },
        {
            id: 2,
            title: "Missão dois",
            description: "Descrição dois",
            value: 25
        },
        {
            id: 3,
            title: "Missão três",
            description: "Descrição três",
            value: 50
        },
        {
            id: 4,
            title: "Missão quatro",
            description: "Descrição quatro",
            value: 25
        }
    ]

    const storageMissions = localStorage.getItem("missions");

    if (storageMissions) {
        return JSON.parse(storageMissions);
    }

    localStorage.setItem("missions", JSON.stringify(initialMissions));
    return initialMissions;
}

const getStoredProducts = () => {
    const initialProducts = [
        {
            id: 1,
            title: "Produto um",
            description: "Descrição um",
            value: 50
        },
        {
            id: 2,
            title: "Produto dois",
            description: "Descrição dois",
            value: 25
        },
        {
            id: 3,
            title: "Produto três",
            description: "Descrição três",
            value: 50
        },
        {
            id: 4,
            title: "Produto quatro",
            description: "Descrição quatro",
            value: 25
        }
    ];

    const storageProducts = localStorage.getItem("products");

    if (storageProducts) {
        return JSON.parse(storageProducts)
    }

    localStorage.setItem("products", JSON.stringify(initialProducts));
    return initialProducts;
}

export const handlers = [
    http.get('/api/missions', () => {
        return HttpResponse.json(getStoredMissions());
    }),

    http.post('/api/missions', async ({ request }) => {
        const newMissionData = await request.json() as IMission;
        const newMission = {
            ...newMissionData,
            id: Math.floor(Math.random() * 10000)
        }

        const missions = getStoredMissions();
        const updatedMissions = [...missions, newMission];
        localStorage.setItem("missions", JSON.stringify(updatedMissions));

        return HttpResponse.json(newMission, { status: 201 });
    }),

    http.get('/api/products', ({ request }) => {
        const url = new URL(request.url)
        console.log("url:", url.searchParams.get("is_achieved"))
        return HttpResponse.json(getStoredProducts());
    }),

    http.post('/api/products', async ({ request }) => {
        const newProductData = await request.json() as IProduct;
        const newProduct = {
            ...newProductData,
            id: Math.floor(Math.random() * 10000)
        }

        const products = getStoredProducts();
        const updatedProducts = [...products, newProduct];
        localStorage.setItem("products", JSON.stringify(updatedProducts));

        return HttpResponse.json(newProduct, { status: 201 });
    }),




  // Mock do GET para buscar tarefas
  http.get('/api/tasks', () => {
    return HttpResponse.json(mockTasks);
  }),

  // Mock do GET para buscar perfil do usuário
  http.get('/api/user/profile', () => {
    return HttpResponse.json(mockUser);
  }),

  // Exemplo de POST para adicionar tarefa
  http.post('/api/tasks', async ({ request }) => {
    const newTask = await request.json() as any;
    return HttpResponse.json({ message: 'Tarefa criada!', task: newTask }, { status: 201 });
  }),
];
