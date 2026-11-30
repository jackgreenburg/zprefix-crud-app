const bcrypt = require('bcrypt');

exports.seed = async function (knex) {
  await knex.raw('TRUNCATE TABLE items, users RESTART IDENTITY CASCADE');

  const password = await bcrypt.hash('password123', 10);

  const [alice, bob, carmen] = await knex('users')
    .insert([
      { first_name: 'Lance', last_name: 'Briggs', username: 'briggs55', password },
      { first_name: 'Brian', last_name: 'Urlacher', username: 'brian54', password },
      { first_name: 'Charles', last_name: 'Tillman', username: 'peanut33', password },
    ])
    .returning('id');

  await knex('items').insert([
    {
      user_id: alice.id,
      item_name: 'Red-Eyed Tree Frog',
      description:
        'Bright green tree frog with big red eyes, blue and yellow sides, and orange feet. Lives in Central American rainforests and is active at night.',
      quantity: 4,
    },
    {
      user_id: alice.id,
      item_name: 'American Bullfrog',
      description: 'The largest frog in North America, known for its deep call.',
      quantity: 2,
    },
    {
      user_id: alice.id,
      item_name: 'Spring Peeper',
      description: 'Tiny chorus frog with an X-shaped mark on its back.',
      quantity: 20,
    },
    {
      user_id: alice.id,
      item_name: 'Glass Frog',
      description:
        'Small lime-green frog with see-through skin on its belly, so you can see its heart and organs. Found in Central and South American forests.',
      quantity: 6,
    },
    {
      user_id: bob.id,
      item_name: 'Poison Dart Frog',
      description:
        'Tiny, brightly colored frog from South America. Its colors warn predators that its skin is toxic. Captive-bred ones are not poisonous.',
      quantity: 10,
    },
    {
      user_id: bob.id,
      item_name: 'Pacman Frog',
      description: 'Round, wide-mouthed frog that sits and waits for food.',
      quantity: 3,
    },
    {
      user_id: bob.id,
      item_name: 'Wood Frog',
      description: 'Brown frog that can survive being frozen in winter.',
      quantity: 12,
    },
    {
      user_id: carmen.id,
      item_name: 'African Clawed Frog',
      description:
        'Fully aquatic frog with clawed back feet and no tongue. It uses its front hands to push food into its mouth. Can live over 20 years.',
      quantity: 5,
    },
    {
      user_id: carmen.id,
      item_name: 'Tomato Frog',
      description: 'Bright red-orange frog from Madagascar.',
      quantity: 7,
    },
    {
      user_id: carmen.id,
      item_name: 'Northern Leopard Frog',
      description: 'Green frog with dark spots, common near ponds.',
      quantity: 15,
    },
  ]);
};