export function generateFakeData(count: number) {
    const roles = ['QA Engineer', 'SDET', 'DevOps', 'Developer', 'Security Analyst'];
    const statuses = ['Active', 'Inactive', 'Pending'] as const;

    return Array.from({ length: count }, (_, i) => {
        const fn = `Subject_${Math.floor(Math.random() * 1000)}`;
        const ln = `Test_${i}`;
        return {
            id: crypto.randomUUID(),
            name: `${fn} ${ln}`,
            email: `${fn.toLowerCase()}.${ln.toLowerCase()}@autolab.io`,
            role: roles[Math.floor(Math.random() * roles.length)],
            status: statuses[Math.floor(Math.random() * statuses.length)],
            lastLogin: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0]
        };
    });
}
