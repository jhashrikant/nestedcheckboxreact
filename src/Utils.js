const jsonData = {
  id: 1,
  name: "Parent1",
  hasChild: true,
  children: [
    {
      id: 2,
      name: 'parent2',
      hasChild: true,
      children: [
        {
          id: 3,
          name: 'child1',
          hasChild: false
        },
        {
          id: 4,
          name: 'child2',
          hasChild: false
        },
        {
          id: 5,
          name: 'child3',
          hasChild: true,
          children: [
            {
              id: 6,
              name: 'child4',
              hasChild:false
            },
            {
              id: 7,
              name: 'child5',
              hasChild:false
            }
          ]
        }
      ]
    },
    {
      id: 8,
      name: "parent3",
      hasChild: false
    },
    {
      id: 9,
      name: "parent4",
      hasChild: false
    },
    {
      id: 10,
      name: "parent5",
      hasChild: false
    }
  ]
}
export default jsonData;